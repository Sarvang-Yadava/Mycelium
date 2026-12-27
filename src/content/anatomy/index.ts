import type { BotanicalTopic } from "../schema";
import { SOURCES } from "../sources";

export const ANATOMY_TOPICS: BotanicalTopic[] = [
  {
    id: "roots",
    title: "Roots & Root Architecture",
    category: "anatomy",
    subcategory: "Below-Ground Organs",
    difficulty: "introductory",
    shortDescription:
      "Anchoring organs that absorb water, dissolved minerals, and anchor vascular plants within soil horizons.",
    introduction:
      "Roots form the subterranean half of most vascular plants. Emerging first from the germinating seed as the radicle, they navigate downward through soil pores using gravity-sensing statocytes while absorbing water and ions across specialized epidermal cells.",
    sections: [
      {
        heading: "Growth Zones of the Root Tip",
        content:
          "A growing root tip is organized into three overlapping zones: cell division inside the apical meristem protected by a sloughing root cap, elongation that pushes the tip through soil resistance, and maturation where cells differentiate into vascular tissue and single-cell root hairs.",
        terminology: [
          { term: "Root cap", definition: "Protective parenchymal sheath secreting mucilage to lubricate soil penetration." },
          { term: "Radicle", definition: "Embryonic root axis that emerges first during seed germination." },
        ],
      },
      {
        heading: "The Endodermis & Selective Filtering",
        content:
          "Before soil water enters the central xylem vessels, it encounters the endodermis lined with the waxy Casparian strip. This barrier forces dissolved minerals to cross living cell membranes, allowing the plant to regulate which ions enter its internal transport stream.",
      },
    ],
    keyFacts: [
      "The Casparian strip blocks uncontrolled apoplastic movement of water and solutes into vascular tissue.",
      "Single-cell root hairs typically live only days to weeks before forming anew behind the advancing root tip.",
    ],
    examples: ["Oak deep structural roots", "Carrots modified as carbohydrate-storing taproots", "Wheat fine fibrous roots"],
    relatedTopics: ["root-systems", "xylem-water-transport", "mycorrhizae", "soil-biodiversity"],
    visual: { kind: "root-system", caption: "Longitudinal root tip zones and branching lateral axes" },
    sources: [SOURCES.openstaxCh30_3, SOURCES.usdaNrcs],
  },
  {
    id: "root-systems",
    title: "Taproot vs. Fibrous Root Systems",
    category: "anatomy",
    subcategory: "Below-Ground Organs",
    difficulty: "introductory",
    shortDescription:
      "Two foundational architectural strategies governing anchorage, water depth, and topsoil stabilization.",
    introduction:
      "Vascular plants generally organize below-ground architecture into taproot systems, common in eudicots and gymnosperms, or fibrous systems, characteristic of monocots such as grasses. Each reflects distinct evolutionary trade-offs between deep hydraulic access and rapid topsoil capture.",
    sections: [
      {
        heading: "Taproots & Deep Foraging",
        content:
          "In a taproot system, the primary embryonic root remains dominant, descending vertically while budding horizontal lateral roots. This design stabilizes tall woody stems against windthrow and reaches deep moisture reserves during prolonged seasonal droughts.",
      },
      {
        heading: "Fibrous Mats & Erosion Control",
        content:
          "In fibrous systems, the primary root fades early and numerous thin, similarly sized adventitious roots emerge from the base of the stem. Their dense shallow web binds mineral soil particles and organic humus tightly, resisting surface erosion after heavy rainfall.",
        terminology: [
          { term: "Adventitious root", definition: "A root originating from non-root tissue such as a stem node or leaf." },
        ],
      },
    ],
    keyFacts: [
      "Grasses often store over half of their living biomass beneath the soil surface in dense fibrous root mats.",
      "Desert woody species can send taproots tens of meters deep toward groundwater tables.",
    ],
    examples: ["Dandelion (Taraxacum) taproot", "Bunchgrass fibrous crowns", "Maize combining fibrous base with prop roots"],
    relatedTopics: ["roots", "grasslands", "soil-biodiversity", "extreme-adaptations"],
    visual: { kind: "root-system", caption: "Side-by-side comparison of taproot depth and fibrous topsoil spread" },
    sources: [SOURCES.openstaxCh30_3, SOURCES.usdaNrcs],
  },
  {
    id: "stems",
    title: "Stems & Vascular Support",
    category: "anatomy",
    subcategory: "Above-Ground Axis",
    difficulty: "introductory",
    shortDescription:
      "Structural conduits elevating leaves toward light while housing continuous xylem and phloem bundles.",
    introduction:
      "Stems link subterranean root intake with aerial photosynthetic canopies. Organized into repeating nodes (where leaves and buds attach) and internodes, stems combine mechanical support with long-distance fluid transport.",
    sections: [
      {
        heading: "Vascular Bundle Arrangement",
        content:
          "In herbaceous monocots, vascular bundles are scattered across ground parenchyma tissue; in eudicots and gymnosperms, bundles form a distinct ring surrounding central pith. That ring enables woody species to expand radially via the vascular cambium.",
      },
      {
        heading: "Modified Stems",
        content:
          "Evolution repeatedly repurposed stems beyond vertical support: horizontal rhizomes spread vegetatively underground, stolons arch above soil, tubers store starch, and succulent cactus stems take over photosynthesis when leaves shrink into spines.",
        terminology: [
          { term: "Rhizome", definition: "Horizontal subterranean stem bearing buds that produce new shoots and adventitious roots." },
          { term: "Node", definition: "Region of a stem from which leaves, branches, or aerial roots emerge." },
        ],
      },
    ],
    keyFacts: [
      "Annual tree rings reflect seasonal changes in secondary xylem cell diameter produced by the vascular cambium.",
      "Fern fronds emerge from creeping underground rhizomes rather than upright woody trunks in most temperate species.",
    ],
    examples: ["Potato starch tubers", "Strawberry surface stolons", "Woodland fern horizontal rhizomes"],
    relatedTopics: ["plant-tissues", "xylem-water-transport", "phloem-translocation", "leaves"],
    visual: { kind: "vascular", caption: "Cross-section showing eudicot vascular ring vs. monocot scattered bundles" },
    sources: [SOURCES.openstaxCh30_2],
  },
  {
    id: "leaves",
    title: "Leaves & Stomatal Architecture",
    category: "anatomy",
    subcategory: "Photosynthetic Organs",
    difficulty: "introductory",
    shortDescription:
      "Solar-harvesting lamina engineered to balance CO₂ intake, light capture, and evaporative water loss.",
    introduction:
      "Most leaves present a wide, thin blade (lamina) attached via a petiole, maximizing light interception while keeping diffusion distances short between air spaces and photosynthetic cells.",
    sections: [
      {
        heading: "Mesophyll & Light Distribution",
        content:
          "Beneath a waxy cuticle and transparent upper epidermis lies tightly packed palisade mesophyll rich in chloroplasts. Below it, loosely arranged spongy mesophyll creates interconnected air pockets allowing carbon dioxide to diffuse rapidly to every photosynthetic cell.",
      },
      {
        heading: "Guard Cells & Stomatal Pores",
        content:
          "Microscopic pores called stomata, most abundant on shaded lower leaf surfaces, are flanked by paired guard cells. By actively pumping potassium ions to alter turgor pressure, guard cells open stomata for CO₂ uptake and close them to conserve water during drought.",
        terminology: [
          { term: "Cuticle", definition: "Hydrophobic waxy coat on aerial plant epidermis reducing uncontrolled evaporation." },
          { term: "Stoma", definition: "Regulatable epidermal pore mediating gas exchange and transpiration." },
        ],
      },
    ],
    keyFacts: [
      "Venation networks deliver water while providing structural ribs that prevent thin blades from tearing in wind.",
      "Shade-grown leaves on the same tree are often broader and thinner than high-sunlight canopy leaves.",
    ],
    examples: ["Compound pinnate fern fronds", "Needle-like conifer leaves conserving moisture", "Floating lily pads with upper-surface stomata"],
    relatedTopics: ["photosynthesis", "transpiration", "chloroplasts-chlorophyll", "extreme-adaptations"],
    visual: { kind: "leaf-cross", caption: "Cross-sectional anatomy of cuticle, mesophyll, veins, and stomata" },
    sources: [SOURCES.openstaxCh30_4, SOURCES.openstaxCh8_1],
  },
  {
    id: "flowers-fruits-seeds",
    title: "Flowers, Fruits & Seeds",
    category: "anatomy",
    subcategory: "Reproductive Organs",
    difficulty: "introductory",
    shortDescription:
      "Specialized angiosperm structures coordinating pollination, embryo protection, and dispersal.",
    introduction:
      "Flowering plants owe much of their global dominance to the evolutionary pairing of flowers (which recruit targeted pollinators), enclosed ovules that develop into nutrient-packed seeds, and fruits engineered to disperse offspring across landscapes.",
    sections: [
      {
        heading: "Four Concentric Floral Whorls",
        content:
          "A typical flower arranges modified leaves in four rings: protective sepals (calyx), attracting petals (corolla), pollen-producing stamens (androecium), and ovule-bearing carpels (gynoecium) at the center.",
      },
      {
        heading: "From Ovary to Fruit",
        content:
          "Following double fertilization, ovules mature into seeds enclosing a dormant embryo and nutritive endosperm, while the surrounding ovary wall develops into a fruit—ranging from fleshy berries eaten by birds to winged samaras carried by autumn wind.",
      },
    ],
    keyFacts: [
      "Botanically, nuts, pods, grains, and maple keys are all types of dry fruits.",
      "Seed coats protect dormant embryos against mechanical damage, desiccation, and digestive enzymes.",
    ],
    examples: ["Maple samara wind-wings", "Legume dehiscent pods", "Fleshy Rosaceae berries"],
    relatedTopics: ["pollination", "fertilization", "seed-formation", "seed-dispersal", "angiosperms"],
    visual: { kind: "blossom", caption: "Diagram of floral whorls: sepal, petal, stamen, and carpel" },
    sources: [SOURCES.openstaxCh32_1, SOURCES.openstaxCh26],
  },
  {
    id: "plant-tissues",
    title: "Plant Tissue Systems & Meristems",
    category: "anatomy",
    subcategory: "Cellular Organization",
    difficulty: "intermediate",
    shortDescription:
      "Dermal, vascular, and ground tissues regenerated continuously by lifelong meristematic stem cells.",
    introduction:
      "Unlike most animals, plants grow indeterminately from localized zones of undifferentiated cells called meristems. These divide repeatedly and differentiate into three tissue systems spanning every root, stem, and leaf.",
    sections: [
      {
        heading: "Three Primary Tissue Systems",
        content:
          "Dermal tissue forms the protective outer epidermis; vascular tissue (xylem and phloem) handles long-distance transport of water, minerals, and sugars; ground tissue (parenchyma, collenchyma, and sclerenchyma) executes photosynthesis, storage, and flexible or rigid mechanical support.",
        terminology: [
          { term: "Parenchyma", definition: "Thin-walled living cells performing photosynthesis, storage, and wound repair." },
          { term: "Sclerenchyma", definition: "Thick, lignified cells imparting durable tensile strength to wood and fibers." },
        ],
      },
      {
        heading: "Apical vs. Lateral Meristems",
        content:
          "Apical meristems at shoot and root tips drive primary vertical elongation, whereas lateral meristems (vascular and cork cambia) add secondary girth and bark to woody perennials.",
      },
    ],
    keyFacts: [
      "Because parenchyma cells retain full genetic potential, many plants regenerate whole individuals from stem cuttings.",
      "Lignin reinforcement in sclerenchyma and xylem walls enabled vascular plants to stand tall against gravity.",
    ],
    examples: ["Flexible collenchyma ribs in celery petioles", "Gritty sclereids in pear flesh", "Vascular cambium inside oak bark"],
    relatedTopics: ["stems", "xylem-water-transport", "phloem-translocation", "leaves"],
    visual: { kind: "vascular", caption: "Organization of dermal, ground, and vascular tissue layers" },
    sources: [SOURCES.openstaxCh30_1],
  },
];
