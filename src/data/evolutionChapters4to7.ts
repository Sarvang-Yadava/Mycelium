import type { EvolutionInfoNode, EvolutionViewId } from "./evolutionTimeline";

export interface PlantGroupCard {
  id: string;
  name: string;
  period: string;
  keyStructures: string[];
  summary: string;
  fossilNote: string;
  livingExample: string;
  atlasTopicId: string;
  mycoLine: string;
}

export const CH4_GROUPS: PlantGroupCard[] = [
  {
    id: "lycophytes",
    name: "Lycophytes",
    period: "Devonian → Present",
    keyStructures: ["Microphylls (single vein)", "Sporangia in strobili cones", "Dichotomous branching"],
    summary:
      "Oldest surviving vascular branch. Extinct Carboniferous giants like Lepidodendron reached tree scale in tropical coal swamps, while living clubmosses remain compact.",
    fossilNote: "Lepidodendron trunks & Stigmaria rooting bases widely preserved in British coal strata (BGS).",
    livingExample: "Clubmosses (Lycopodium), spike mosses, quillworts",
    atlasTopicId: "ferns-pteridophytes",
    mycoLine: "Tiny modern clubmosses belong to the same ancient branch whose extinct cousins formed towering coal forests!",
  },
  {
    id: "ferns",
    name: "Ferns",
    period: "Devonian → Present",
    keyStructures: ["Megaphyll fronds", "Underground rhizomes", "Coiled fiddleheads", "Sori & sporangia"],
    summary:
      "Diverse seedless vascular plants combining multi-veined fronds with dust-fine wind-dispersed spores produced inside clusters of sporangia (sori) beneath fertile pinnae.",
    fossilNote: "Carboniferous tree ferns (Psaronius) formed mid-canopy layers in equatorial peat swamps.",
    livingExample: "Spreading wood fern (Dryopteris expansa), Cyathea tree ferns",
    atlasTopicId: "species-dryopteris-expansa",
    mycoLine: "Flip a mature fern frond over in late summer — those amber dots are sori packed with spore-launching sporangia!",
  },
  {
    id: "horsetails",
    name: "Horsetails",
    period: "Devonian → Present",
    keyStructures: ["Hollow ribbed jointed stems", "Reduced whorled leaves", "Terminal strobili", "Silica-rich walls"],
    summary:
      "A distinctive monilophyte lineage with segmented hollow stems and whorls of tiny scale-like leaves. Extinct Calamites grew into tree-sized wetland stands.",
    fossilNote: "Segmented Calamites pith casts and Annularia foliage are classic Carboniferous fossils (BGS).",
    livingExample: "Scouring rush (Equisetum hyemale), field horsetail",
    atlasTopicId: "ferns-pteridophytes",
    mycoLine: "Horsetails feel gritty because their stems incorporate silica — ancient Calamites relatives stood meters tall!",
  },
];

export const CH4_SPORE_STEPS = [
  { step: "01", title: "Mature Sporophyte", summary: "Diploid leafy plant stands upright with true vascular tissue.", label: "Sporophyte (2n)", x: 80, y: 16 },
  { step: "02", title: "Sporangium Forms", summary: "Specialized spore cases cluster on fertile pinnae or cones.", label: "Sporangium (sorus)", x: 80, y: 16 },
  { step: "03", title: "Spore Development", summary: "Meiosis produces haploid spores coated with protective sporopollenin.", label: "Meiosis → Spores (n)", x: 80, y: 16 },
  { step: "04", title: "Spore Release", summary: "Drying annulus springs open, flinging tiny spores into moving air.", label: "Spring Catapult", x: 80, y: 16 },
  { step: "05", title: "Wind Dispersal", summary: "Lightweight spores drift far across damp forest understories.", label: "Airborne Dispersal", x: 80, y: 80 },
  { step: "06", title: "Gametophyte Growth", summary: "In moist shade, a spore germinates into a tiny heart-shaped gametophyte.", label: "Gametophyte (n)", x: 80, y: 80 },
  { step: "07", title: "Water-Film Fertilisation", summary: "Flagellated sperm swim through dew/rain to the egg — launching a new sporophyte.", label: "Moisture Required → 2n", x: 20, y: 80 },
];

export const CH4_FOSSIL_NOTES: EvolutionInfoNode[] = [
  {
    id: "fossil-lepidodendron",
    label: "Lepidodendron †",
    sublabel: "Scale-tree Lycophyte",
    xPct: 24,
    yPct: 38,
    color: "#e6a772",
    explanation: "Diamond-patterned bark impressions from Carboniferous giant lycophytes rooted in waterlogged peat via Stigmaria bases.",
    evidenceNote: "Direct fossil compression & cast (BGS).",
    atlasTopicId: "ferns-pteridophytes",
    mycoLine: "Those diamond scars on coal rock are where ancient needle-like microphylls attached!",
  },
  {
    id: "fossil-psaronius",
    label: "Psaronius & Pecopteris †",
    sublabel: "Tree-fern Relatives",
    xPct: 50,
    yPct: 48,
    color: "#8de06e",
    explanation: "Fossilized fern-like fronds preserved inside coal balls and dark shales documenting diverse spore-bearing canopies.",
    evidenceNote: "Scientific reconstruction combining compressed fronds with anatomical permineralizations.",
    atlasTopicId: "ferns-pteridophytes",
    mycoLine: "Living tree ferns help scientists reconstruct how ancient Psaronius fronds unfolded!",
  },
  {
    id: "fossil-calamites",
    label: "Calamites †",
    sublabel: "Giant Horsetail",
    xPct: 76,
    yPct: 40,
    color: "#c5e69c",
    explanation: "Ribbed segmented stem pith casts preserving nodal rings where whorled leafy branches sprouted along swamp banks.",
    evidenceNote: "Direct fossil cast; Equisetum is a smaller living relative.",
    atlasTopicId: "ferns-pteridophytes",
    mycoLine: "Compare a ribbed Calamites fossil right beside a living Equisetum stem — unmistakable family resemblance!",
  },
];

export const CH5_GYMNOSPERMS: PlantGroupCard[] = [
  {
    id: "conifers",
    name: "Conifers",
    period: "Carboniferous–Permian → Present",
    keyStructures: ["Woody ovulate cones", "Small pollen cones", "Needle/scale leaves", "Resin canals"],
    summary: "Pines, spruces, firs, and redwoods dominating cold and seasonal landscapes with narrow embolism-resistant tracheids and wind-borne winged seeds.",
    fossilNote: "Abundant Mesozoic conifer wood, cones, and pollen.",
    livingExample: "Coast redwood (Sequoia sempervirens), Bristlecone pine",
    atlasTopicId: "species-sequoia-sempervirens",
    mycoLine: "Tallest AND oldest known non-clonal living trees on Earth are both conifers!",
  },
  {
    id: "cycads",
    name: "Cycads",
    period: "Permian–Mesozoic → Present",
    keyStructures: ["Palm-like pinnate fronds", "Stout unbranched trunks", "Large central cones", "Motile sperm"],
    summary: "Ancient seed plants superficially resembling palms — critically, cycads still release large flagellated motile sperm inside a pollen tube fluid chamber!",
    fossilNote: "Diverse Mesozoic cycad fronds and trunks worldwide.",
    livingExample: "Sago cycads (Cycas), Dioon edule",
    atlasTopicId: "gymnosperms",
    mycoLine: "Big myth-buster: cycads produce seeds AND pollen, yet still keep swimming sperm!",
  },
  {
    id: "ginkgo",
    name: "Ginkgo",
    period: "Mesozoic → Present",
    keyStructures: ["Fan-shaped dichotomous leaves", "Fleshy-coated ovules", "Motile sperm"],
    summary: "Ginkgo biloba is the sole surviving species of a once-widespread lineage — shedding golden autumn fans and retaining motile sperm delivered via pollen tubes.",
    fossilNote: "Mesozoic Ginkgo-like leaf compressions nearly mirror modern foliage.",
    livingExample: "Ginkgo biloba",
    atlasTopicId: "species-ginkgo-biloba",
    mycoLine: "Ginkgo isn't a flowering tree — its seeds sit naked without any ovary-derived fruit!",
  },
  {
    id: "gnetophytes",
    name: "Gnetophytes",
    period: "Early Cretaceous → Present",
    keyStructures: ["Paired vessel-like xylem elements", "Distinctive desert/woodland habits", "Cone-like strobili"],
    summary: "An unusual gymnosperm group including Welwitschia mirabilis of the Namib Desert, desert Ephedra, and tropical Gnetum.",
    fossilNote: "Pollen and macrofossils recorded from the Early Cretaceous onward.",
    livingExample: "Welwitschia mirabilis, Ephedra",
    atlasTopicId: "species-welwitschia-mirabilis",
    mycoLine: "Welwitschia lives for centuries in the Namib Desert using just two continuously growing leaves!",
  },
];

export const CH6_FLOWER_PARTS: EvolutionInfoNode[] = [
  { id: "sepal", label: "Sepal", sublabel: "Outer Bud Shield", xPct: 29, yPct: 72, color: "#8de06e", explanation: "Leaf-like outer floral units enclosing and shielding delicate developing buds before bloom.", evidenceNote: "Collectively form the calyx.", atlasTopicId: "flowers-fruits-seeds", mycoLine: "Sepals protect young buds like folded green armor before opening day!" },
  { id: "petal", label: "Petal", sublabel: "Visual Signal", xPct: 26, yPct: 37, color: "#f2a799", explanation: "Pigmented structures attracting compatible animal pollinators (reduced or absent in many wind-pollinated flowers).", evidenceNote: "Collectively form the corolla; not every species possesses petals.", atlasTopicId: "pollination", mycoLine: "Grasses skip showy petals completely because the wind doesn't care about colors!" },
  { id: "anther", label: "Anther", sublabel: "Pollen Producer", xPct: 36, yPct: 24, color: "#ffd166", explanation: "Upper chamber of the stamen releasing pollen grains (young male gametophytes).", evidenceNote: "Supported aloft by the slender filament.", atlasTopicId: "pollination", mycoLine: "Pollen dusts onto visiting pollinators right here — ready for travel!" },
  { id: "filament", label: "Filament", sublabel: "Stamen Stalk", xPct: 41, yPct: 48, color: "#d9b47a", explanation: "Slender stalk positioning the anther to contact insect bodies or catch passing wind currents.", evidenceNote: "Together anther + filament make up the stamen.", atlasTopicId: "flowers-fruits-seeds", mycoLine: "Stamen height matches the pollinator's body geometry!" },
  { id: "stigma", label: "Stigma", sublabel: "Pollen Landing Pad", xPct: 50, yPct: 21, color: "#c5e69c", explanation: "Receptive sticky or feathery tip of the carpel where compatible pollen lands and germinates.", evidenceNote: "Pollination succeeds here — fertilization happens deeper inside!", atlasTopicId: "pollination", mycoLine: "Wind-pollinated grasses grow feathery stigmas to comb floating pollen from air!" },
  { id: "style", label: "Style", sublabel: "Tube Pathway", xPct: 51, yPct: 38, color: "#9be0a8", explanation: "Tubular tissue connecting stigma to ovary through which the pollen tube elongates downward.", evidenceNote: "Screens compatible vs incompatible pollen chemistry.", atlasTopicId: "fertilization", mycoLine: "The pollen tube literally grows down this living corridor toward the ovule!" },
  { id: "ovary", label: "Ovary", sublabel: "Encloses Ovules", xPct: 43, yPct: 67, color: "#79d4ee", explanation: "Swollen basal carpel chamber shielding ovules. After fertilization, the ovary wall matures into a fruit.", evidenceNote: "Some fruits also incorporate accessory floral tissues.", atlasTopicId: "flowers-fruits-seeds", mycoLine: "Remember: ovaries become fruits — that's what sets angiosperms apart from pine cones!" },
  { id: "ovule", label: "Ovule", sublabel: "Future Seed", xPct: 57, yPct: 72, color: "#e6a772", explanation: "Houses the female gametophyte (embryo sac). Double fertilization converts each fertilized ovule into a seed.", evidenceNote: "Contains egg cell + central cell with two polar nuclei.", atlasTopicId: "seed-formation", mycoLine: "One flower ovary can hold one single ovule (peach) or hundreds (poppy)!" },
];

export const CH6_FRUIT_TYPES = [
  { id: "berry", name: "Berry", example: "Tomato, blueberry, grape", desc: "Fleshy pericarp enclosing multiple seeds derived from a single ovary." },
  { id: "drupe", name: "Drupe", example: "Peach, cherry, olive", desc: "Fleshy outer layer surrounding a hardened stony pit protecting one seed." },
  { id: "legume", name: "Legume", example: "Pea pod, bean", desc: "Dry pod splitting cleanly along two seams to scatter mature seeds." },
  { id: "capsule", name: "Capsule", example: "Poppy, cotton", desc: "Dry multi-chambered fruit opening via pores or valves in dry breeze." },
  { id: "caryopsis", name: "Caryopsis (Grain)", example: "Wheat, maize, rice", desc: "Dry one-seeded grass fruit where seed coat fuses tightly to fruit wall." },
];

export const CH7_GROWTH_FORMS = [
  { id: "trees", name: "Trees", note: "Growth form — NOT a single clade! Found independently in conifers, oaks, palms, and extinct lycophytes.", example: "Redwood (gymnosperm) vs White Oak (eudicot)", topicId: "forests" },
  { id: "shrubs", name: "Shrubs", note: "Multi-stemmed woody plants occupying forest understories, chaparral, and dry uplands.", example: "Elderberry, sagebrush", topicId: "angiosperms" },
  { id: "herbs", name: "Herbs", note: "Non-woody green stems completing seasonal cycles swiftly above ground.", example: "Wildflowers, ferns, mints", topicId: "plant-biodiversity" },
  { id: "grasses", name: "Grasses", note: "Monocots with basal meristems resisting grazing, fire, and open prairie winds.", example: "Fescue, wheat, bamboo", topicId: "grasslands" },
  { id: "climbers", name: "Climbers & Lianas", note: "Invest carbon in vertical reach rather than thick self-supporting trunks.", example: "Ivy, tropical lianas", topicId: "forests" },
  { id: "epiphytes", name: "Epiphytes", note: "Non-parasitic plants perched on host branches harvesting rain and airborne dust.", example: "Bromeliads, canopy orchids", topicId: "forests" },
  { id: "aquatic", name: "Aquatic Plants", note: "Flexible submerged or floating bodies with internal air spaces (aerenchyma).", example: "Water lilies, seagrass (Zostera marina)", topicId: "species-zostera-marina" },
  { id: "succulents", name: "Succulents", note: "Fleshy water-storing leaves or stems evolved convergently across multiple clades.", example: "Cacti, aloes, agaves", topicId: "deserts" },
];

export const CH7_INNOVATION_RECAP: {
  id: string;
  label: string;
  chapter: EvolutionViewId;
  nodeId: string;
  summary: string;
  modernExample: string;
}[] = [
  { id: "algae", label: "Green Plant Ancestry", chapter: "ch1", nodeId: "shared-ancestor", summary: "Chlorophyll a/b & sporopollenin shared with freshwater charophyte relatives.", modernExample: "Chara stoneworts" },
  { id: "land", label: "Colonisation of Land", chapter: "ch2", nodeId: "embryophytes", summary: "Waxy cuticle and sheltered embryos enabled terrestrial survival.", modernExample: "Liverworts & mosses" },
  { id: "vascular", label: "Vascular Tissue & Lignin", chapter: "ch3", nodeId: "tracheophytes", summary: "Xylem, phloem, and lignin unlocked upright transport and height.", modernExample: "All vascular flora" },
  { id: "spores", label: "Spore Diversification", chapter: "ch4", nodeId: "monilophytes", summary: "Lycophytes, ferns & horsetails built towering coal-swamp forests.", modernExample: "Dryopteris, Equisetum" },
  { id: "seeds", label: "Heterospory, Pollen & Seeds", chapter: "ch5", nodeId: "spermatophytes", summary: "Protected dormant embryos with food reserves transformed dry habitats.", modernExample: "Pines, cycads, Ginkgo" },
  { id: "flowers", label: "Flowers, Double Fert. & Fruits", chapter: "ch6", nodeId: "angiosperms", summary: "Enclosed ovules, targeted pollination & animal/wind fruit dispersal.", modernExample: "Oaks, grasses, orchids" },
  { id: "modern", label: "Coexisting Living World", chapter: "ch7", nodeId: "eudicots", summary: "Every lineage continues adapting independently across modern biomes.", modernExample: "Global flora today" },
];
