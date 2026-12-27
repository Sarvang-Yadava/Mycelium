import type { BotanicalTopic } from "../schema";
import { SOURCES } from "../sources";

export const PHYSIOLOGY_TOPICS: BotanicalTopic[] = [
  {
    id: "photosynthesis",
    title: "Photosynthesis",
    category: "physiology",
    subcategory: "Carbon Fixation",
    difficulty: "introductory",
    shortDescription:
      "The biochemical conversion of sunlight, carbon dioxide, and water into chemical energy and oxygen.",
    introduction:
      "Photosynthesis underpins nearly every terrestrial and marine food web. Through two coupled stages inside leaf chloroplasts, photoautotrophs capture solar photons to assemble energy-rich sugars while releasing molecular oxygen split from water.",
    sections: [
      {
        heading: "Light-Dependent Reactions",
        content:
          "Along thylakoid membranes, light excites electrons in chlorophyll within Photosystems II and I. Water molecules are split to replenish electrons—releasing O₂—while proton gradients drive synthesis of ATP and NADPH.",
      },
      {
        heading: "The Calvin Cycle",
        content:
          "Inside the chloroplast stroma, the enzyme RuBisCO fixes atmospheric CO₂ into three-carbon sugar precursors using ATP and NADPH. These triose phosphates fuel cellulose construction, starch reserves, and cellular respiration.",
        terminology: [
          { term: "RuBisCO", definition: "Ribulose-1,5-bisphosphate carboxylase/oxygenase, the key carbon-fixing enzyme." },
        ],
      },
    ],
    keyFacts: [
      "RuBisCO is the most abundant protein enzyme on Earth.",
      "Oxygen evolved during photosynthesis comes strictly from split water molecules (H₂O), not from CO₂.",
    ],
    examples: ["C3 woodland ferns & temperate trees", "C4 maize & savanna grasses minimizing photorespiration", "CAM desert succulents opening stomata at night"],
    relatedTopics: ["chloroplasts-chlorophyll", "leaves", "cellular-respiration", "forests"],
    visual: { kind: "leaf-cross", caption: "Coupled thylakoid light reactions and stromal Calvin cycle" },
    sources: [SOURCES.openstaxCh8, SOURCES.openstaxCh8_1],
  },
  {
    id: "chloroplasts-chlorophyll",
    title: "Chloroplasts & Chlorophyll",
    category: "physiology",
    subcategory: "Light Absorption",
    difficulty: "intermediate",
    shortDescription:
      "Endosymbiotic solar organelles and light-harvesting pigments that drive terrestrial primary production.",
    introduction:
      "Chloroplasts descend from ancient photosynthetic cyanobacteria engulfed by early eukaryotic ancestors. Stacked thylakoid disks (grana) hold antenna complexes packed with chlorophyll a, chlorophyll b, and protective carotenoids.",
    sections: [
      {
        heading: "Selective Wavelength Absorption",
        content:
          "Chlorophyll absorbs strongly in blue-violet and red bands of the visible spectrum while reflecting much of the green band—explaining the dominant hue of foliage. Accessory carotenoids harvest blue-green wavelengths and safely dissipate excess heat during harsh sunlight.",
      },
      {
        heading: "Structural Plasticity",
        content:
          "Under gentle shade, chloroplasts orient flat across the upper mesophyll to maximize photon capture. Under intense midday sun, cytoskeletal tracks shift them along vertical cell walls to prevent photodamage.",
      },
    ],
    keyFacts: [
      "Chloroplasts retain their own circular DNA and divide independently within plant cells.",
      "Autumn foliage reveals pre-existing yellow and orange carotenoids as green chlorophyll molecules break down.",
    ],
    examples: ["Stacked grana in shade-adapted ferns", "Carotenoid photoprotection in alpine evergreens"],
    relatedTopics: ["photosynthesis", "leaves", "extreme-adaptations"],
    visual: { kind: "leaf-cross", caption: "Chloroplast envelope, grana stacks, and light absorbance bands" },
    sources: [SOURCES.openstaxCh8_2],
  },
  {
    id: "cellular-respiration",
    title: "Plant Cellular Respiration",
    category: "physiology",
    subcategory: "Energy Metabolism",
    difficulty: "intermediate",
    shortDescription:
      "Continuous oxidation of photosynthetic sugars inside mitochondria to power growth, ion uptake, and repair.",
    introduction:
      "Plants do not stop using oxygen when darkness falls. Both day and night, mitochondria inside roots, stems, flowers, and leaves break down sugars produced by photosynthesis to generate ATP required for active mineral transport and cellular maintenance.",
    sections: [
      {
        heading: "Below-Ground Oxygen Demand",
        content:
          "Because roots cannot photosynthesize, they rely entirely on phloem-delivered sucrose and oxygen diffusing through air-filled soil pores. Waterlogged, compacted soils suffocate root respiration and halt nutrient uptake.",
      },
    ],
    keyFacts: [
      "Over 24 hours, growing healthy plants fix far more CO₂ via photosynthesis than they release via respiration.",
      "Wetland plants develop air channels (aerenchyma) so oxygen reaches submerged roots.",
    ],
    examples: ["Active ion pumping inside root hairs", "Aerenchyma ventilation in cattails and rice"],
    relatedTopics: ["photosynthesis", "wetlands", "phloem-translocation", "roots"],
    visual: { kind: "vascular", caption: "Sugar flow from leaves to respiring roots and meristems" },
    sources: [SOURCES.openstaxCh8_1, SOURCES.openstaxCh30_5],
  },
  {
    id: "transpiration",
    title: "Transpiration",
    category: "physiology",
    subcategory: "Water Flux",
    difficulty: "introductory",
    shortDescription:
      "Evaporative water vapor release through leaf stomata that cools foliage and pulls sap skyward.",
    introduction:
      "Roughly 90–95% of water drawn in by a plant's roots leaves the plant as vapor through open stomata. Far from being wasted, this continuous upward flux cools sun-exposed leaves and creates the negative pressure driving xylem transport.",
    sections: [
      {
        heading: "The Carbon–Water Trade-Off",
        content:
          "Whenever stomata open to admit atmospheric CO₂ for photosynthesis, moist internal leaf spaces lose water vapor to drier outside air. Vapor pressure deficit, wind speed, temperature, and soil moisture jointly govern transpiration rates.",
      },
    ],
    keyFacts: [
      "A single mature temperate deciduous tree can transpire hundreds of liters of water on a warm summer day.",
      "Transpiration feeds local humidity and downwind rainfall recycling across forested continents.",
    ],
    examples: ["Midday stomatal closure during heatwaves", "Waxy stomatal crypts inside arid pine needles"],
    relatedTopics: ["leaves", "xylem-water-transport", "forests", "deserts"],
    visual: { kind: "leaf-cross", caption: "Water vapor exiting spongy mesophyll through open stomata" },
    sources: [SOURCES.openstaxCh30_5, SOURCES.openstaxCh30_4],
  },
  {
    id: "xylem-water-transport",
    title: "Xylem & Cohesion-Tension Flow",
    category: "physiology",
    subcategory: "Water Flux",
    difficulty: "intermediate",
    shortDescription:
      "Dead, lignified pipework lifting soil water over 100 meters skyward without a mechanical pump.",
    introduction:
      "Tall trees move thousands of liters of water upward daily against gravity using purely physical forces: evaporation at leaf surfaces generates negative tension pulled down uninterrupted hydrogen-bonded columns of water inside rigid xylem conduits.",
    sections: [
      {
        heading: "Tracheids & Vessel Elements",
        content:
          "Mature xylem conducting cells are hollow and dead at functional maturity, reinforced with spiral or pitted lignin walls so they do not collapse inward under extreme negative pressure. Gymnosperms rely on narrow tracheids, while most angiosperms also evolved wider vessel elements.",
        terminology: [
          { term: "Cavitation", definition: "Formation of an air bubble (embolism) inside a water-filled xylem conduit under severe tension." },
        ],
      },
    ],
    keyFacts: [
      "Cohesion between water molecules and adhesion to hydrophilic xylem walls maintain unbroken tension columns.",
      "Narrow conifer tracheids resist freeze-thaw embolism better than wide tropical vessel elements.",
    ],
    examples: ["Coast redwood vertical water lift exceeding 100 m", "Ring-porous oak springwood vessels"],
    relatedTopics: ["transpiration", "roots", "stems", "species-sequoia-sempervirens"],
    visual: { kind: "vascular", caption: "Upward cohesion-tension stream inside lignified xylem" },
    sources: [SOURCES.openstaxCh30_5],
  },
  {
    id: "phloem-translocation",
    title: "Phloem & Sugar Translocation",
    category: "physiology",
    subcategory: "Solute Distribution",
    difficulty: "intermediate",
    shortDescription:
      "Living sieve-tube networks moving sucrose, amino acids, and signals bidirectionally from sources to sinks.",
    introduction:
      "While xylem lifts water upward along one direction, living phloem distributes photosynthetic sugars wherever metabolic demand lies—downward to roots in autumn, upward to opening buds in spring, and sideways into developing fruits.",
    sections: [
      {
        heading: "Pressure-Flow Hypothesis",
        content:
          "Companion cells actively load sucrose into sieve-tube elements at sugar 'sources' (mature leaves). Osmotic water entry raises internal turgor pressure, pushing sap smoothly toward lower-pressure 'sinks' (roots, meristems, seeds) where sugars unload.",
      },
    ],
    keyFacts: [
      "Unlike xylem, sieve-tube elements remain alive at maturity and rely on adjacent companion cells for energy.",
      "Girdling a tree trunk cuts the outer phloem, starving its roots even while upward xylem water initially continues.",
    ],
    examples: ["Spring maple sap mobilization", "Carbon delivery feeding mycorrhizal fungi at roots"],
    relatedTopics: ["xylem-water-transport", "stems", "mycorrhizae", "plant-hormones"],
    visual: { kind: "vascular", caption: "Pressure-flow bulk movement between leaf source and root sink" },
    sources: [SOURCES.openstaxCh30_5],
  },
  {
    id: "plant-hormones",
    title: "Plant Hormones & Tropic Responses",
    category: "physiology",
    subcategory: "Chemical Signaling",
    difficulty: "intermediate",
    shortDescription:
      "Trace organic messengers coordinating light bending, root branching, ripening, and drought defense.",
    introduction:
      "Without a nervous system, plants integrate light direction, gravity, wounding, and moisture stress via small diffusible phytohormones acting in precise concentration ratios across tissues.",
    sections: [
      {
        heading: "Five Classical Hormone Groups",
        content:
          "Auxin directs phototropism, apical dominance, and lateral root initiation; cytokinins promote cell division and shoot branching; gibberellins trigger stem elongation and germination; abscisic acid closes stomata during drought; and gaseous ethylene coordinates fruit ripening and leaf abscission.",
      },
    ],
    keyFacts: [
      "The ratio of auxin to cytokinin governs whether cultured plant tissue forms roots or shoots.",
      "Abscisic acid acts as a rapid chemical warning when dry soils trigger stomatal closure.",
    ],
    examples: ["Window-sill shoots bending toward light via auxin redistribution", "Ripening fruit emitting ethylene"],
    relatedTopics: ["roots", "germination", "transpiration", "extreme-adaptations"],
    visual: { kind: "blossom", caption: "Hormonal balance guiding phototropism and root branching" },
    sources: [SOURCES.openstaxCh30_6],
  },
  {
    id: "stomata-guard-cells",
    title: "Stomata & Guard Cells",
    category: "physiology",
    subcategory: "Gas Exchange",
    difficulty: "introductory",
    shortDescription:
      "Turgor-powered epidermal valves balancing CO₂ uptake for photosynthesis against evaporative water loss.",
    introduction:
      "Microscopic pores called stomata punctuate leaf surfaces—most densely on shaded lower undersides. Each pore is framed by a pair of curved guard cells whose internal water pressure controls whether gases may pass freely.",
    sections: [
      {
        heading: "How Guard Cells Open and Close",
        content:
          "Ion pumps move potassium (K⁺) and chloride ions into guard cells, lowering water potential so water enters by osmosis. As turgor rises, reinforced inner cell walls bow outward to open the pore. During water stress, abscisic acid signals ion efflux, collapsing turgor to seal the stoma.",
        terminology: [
          { term: "Turgor pressure", definition: "Internal hydrostatic force of water pressing plasma membranes against cell walls." },
        ],
      },
      {
        heading: "Multiple Environmental Drivers",
        content:
          "Light alone does not determine stomatal behavior. Guard cells integrate blue-light cues, internal CO₂ concentration, leaf water status, abscisic acid signaling, and atmospheric vapor pressure deficit—responses that vary markedly across plant lineages.",
      },
    ],
    keyFacts: [
      "A single square millimeter of broad leaf underside can hold dozens to hundreds of stomatal pores.",
      "Closing stomata during drought slows transpiration loss but simultaneously restricts CO₂ diffusion into mesophyll air spaces.",
    ],
    examples: ["Abaxial stomata in temperate oak leaves", "Night-opening stomata in desert CAM agave", "Upper-surface stomata on floating water lilies"],
    relatedTopics: ["leaves", "transpiration", "mesophyll-tissues", "c3-c4-cam-pathways"],
    visual: { kind: "leaf-cross", caption: "Guard cell turgor mechanics mediating CO₂ intake and H₂O vapor release" },
    sources: [SOURCES.openstaxCh30_4, SOURCES.openstaxCh30_5, SOURCES.hhmiPhotosynthesis],
  },
  {
    id: "mesophyll-tissues",
    title: "Mesophyll Tissues",
    category: "physiology",
    subcategory: "Leaf Internal Anatomy",
    difficulty: "introductory",
    shortDescription:
      "Chloroplast-rich palisade columns and airy spongy layers inside the leaf blade where most photosynthesis occurs.",
    introduction:
      "Sandwiched between the protective upper and lower epidermis, mesophyll parenchyma forms the living photosynthetic interior of a leaf. Its dual architecture combines dense light capture above with rapid internal gas diffusion below.",
    sections: [
      {
        heading: "Palisade vs. Spongy Layers",
        content:
          "Columnar palisade mesophyll cells pack tightly beneath the upper epidermis, positioning dozens of chloroplasts directly beneath incoming sunlight. Beneath them, loosely shaped spongy mesophyll surrounds interconnected air chambers that channel CO₂ from stomata directly toward photosynthetic membranes.",
      },
    ],
    keyFacts: [
      "Intercellular air spaces inside spongy mesophyll can occupy a substantial share of leaf volume, speeding gas diffusion.",
      "Sun-exposed leaves often build two or more layers of palisade cells, whereas shade leaves remain thinner to transmit scarce light.",
    ],
    examples: ["Thick double palisade in sunlit canopy beech leaves", "Airy spongy tissue supporting gas exchange in aquatic plants"],
    relatedTopics: ["leaves", "stomata-guard-cells", "chloroplasts-chlorophyll", "photosynthesis"],
    visual: { kind: "leaf-cross", caption: "Cross-section comparing packed palisade columns with airy spongy mesophyll" },
    sources: [SOURCES.openstaxCh30_4, SOURCES.openstaxCh8_1, SOURCES.netlogoChloroplasts],
  },
  {
    id: "light-dependent-reactions",
    title: "Light-Dependent Reactions",
    category: "physiology",
    subcategory: "Thylakoid Energetics",
    difficulty: "intermediate",
    shortDescription:
      "Chlorophyll photon capture, water splitting, electron transport, and ATP/NADPH assembly inside thylakoid membranes.",
    introduction:
      "Embedded in stacked thylakoid membranes (grana), large pigment-protein complexes capture visible light and convert electromagnetic energy into chemical carriers—ATP and NADPH—needed by the Calvin cycle.",
    sections: [
      {
        heading: "Photosystems II & I (The Z-Scheme)",
        content:
          "Light absorbed in Photosystem II (P680) drives electrons into a membrane transport chain while an oxygen-evolving complex splits water (H₂O) into electrons, protons (H⁺), and released O₂. Cytochrome b6f pumps additional protons into the thylakoid lumen before Photosystem I (P700) re-energizes electrons to reduce NADP⁺ into NADPH.",
        terminology: [
          { term: "ATP synthase", definition: "Rotary membrane enzyme coupling proton flow down the lumen-to-stroma gradient to ATP synthesis." },
          { term: "Photolysis", definition: "Light-driven oxidation of water molecules replacing electrons lost from Photosystem II." },
        ],
      },
    ],
    keyFacts: [
      "Photosystem II operates first in the linear electron transport sequence; it was named II simply because it was discovered after Photosystem I.",
      "Every molecule of O₂ released during photosynthesis originates from water oxidation inside the thylakoid lumen.",
    ],
    examples: ["Proton-motive ATP synthesis across grana stacks", "Cyclic electron flow balancing extra ATP demand"],
    relatedTopics: ["photosynthesis", "chloroplasts-chlorophyll", "calvin-cycle"],
    visual: { kind: "leaf-cross", caption: "Thylakoid electron flow linking PSII, cytochrome b6f, ATP synthase, and PSI" },
    sources: [SOURCES.openstaxCh8_2, SOURCES.hhmiPhotosynthesis, SOURCES.isprSunEbook],
  },
  {
    id: "calvin-cycle",
    title: "Calvin Cycle & Carbon Fixation",
    category: "physiology",
    subcategory: "Carbon Fixation",
    difficulty: "intermediate",
    shortDescription:
      "Light-independent stromal cycle using ATP and NADPH to fix CO₂ into three-carbon G3P sugar precursors.",
    introduction:
      "Occurring in the watery chloroplast stroma, the Calvin cycle does not absorb photons directly—yet it stalls quickly in darkness because it depends continuously on ATP and NADPH generated by the light-dependent reactions.",
    sections: [
      {
        heading: "Three Coupled Phases",
        content:
          "1) Fixation: RuBisCO attaches inorganic CO₂ to five-carbon RuBP, yielding unstable six-carbon intermediates that split immediately into 3-PGA. 2) Reduction: ATP and NADPH convert 3-PGA into energy-rich three-carbon G3P (glyceraldehyde 3-phosphate). 3) Regeneration: ATP powers rearrangement of most G3P back into RuBP so carbon capture continues.",
        terminology: [
          { term: "G3P", definition: "Three-carbon triose phosphate exported from the Calvin cycle to build sucrose, starch, and cellulose." },
          { term: "RuBP", definition: "Ribulose-1,5-bisphosphate, the five-carbon molecule that accepts CO₂ during carbon fixation." },
        ],
      },
    ],
    keyFacts: [
      "One complete turn does NOT directly assemble a six-carbon glucose molecule; three CO₂ entries yield one net exported G3P.",
      "Exported G3P serves as the building block for glucose, sucrose, starch reserves, amino acids, and structural cellulose.",
    ],
    examples: ["Net export of G3P feeding starch grain storage in leaf chloroplasts", "Sucrose loading into phloem sieve tubes"],
    relatedTopics: ["photosynthesis", "light-dependent-reactions", "phloem-translocation", "c3-c4-cam-pathways"],
    visual: { kind: "leaf-cross", caption: "Three-phase stromal cycle coupling fixation, reduction, and RuBP regeneration" },
    sources: [SOURCES.openstaxCh8_3, SOURCES.hhmiPhotosynthesis, SOURCES.labxchangeEnergyFlow],
  },
  {
    id: "limiting-factors",
    title: "Limiting Factors in Photosynthesis",
    category: "physiology",
    subcategory: "Environmental Physiology",
    difficulty: "introductory",
    shortDescription:
      "How light intensity, CO₂ availability, water status, and temperature jointly constrain carbon fixation rates.",
    introduction:
      "Photosynthetic output rarely tracks a single environmental input indefinitely. As formulated in Blackman's law of limiting factors, when a biochemical process depends on several factors, its overall rate is constrained by whichever essential input is scarcest.",
    sections: [
      {
        heading: "Plateaus, Drought & Thermal Optima",
        content:
          "Increasing light lifts photosynthesis steeply under dim conditions until CO₂ diffusion or enzyme turnover caps the rate on a flat plateau. Water deficit reduces photosynthesis mainly through stomatal closure and declining cell turgor rather than scarcity of water as a chemical reactant. Temperature accelerates enzyme catalysis only up to an optimum before heat destabilizes membranes and enzymes.",
      },
    ],
    keyFacts: [
      "Adding extra sunlight to a CO₂-starved greenhouse leaf will not substantially raise its carbon fixation rate.",
      "Photosynthesis curves are qualitative teaching tools; exact optima differ strongly between cool-climate ferns and desert grasses.",
    ],
    examples: ["Shade-limited woodland understory saplings", "Midday drought closure capping carbon gain"],
    relatedTopics: ["photosynthesis", "stomata-guard-cells", "transpiration", "calvin-cycle"],
    visual: { kind: "leaf-cross", caption: "Qualitative saturation plateau when a secondary factor becomes limiting" },
    sources: [SOURCES.labxchangeNcertCh13, SOURCES.ospsgxThreeFactors, SOURCES.openstaxCh8_1],
  },
  {
    id: "c3-c4-cam-pathways",
    title: "C3, C4 & CAM Carbon Pathways",
    category: "physiology",
    subcategory: "Carbon Fixation",
    difficulty: "advanced",
    shortDescription:
      "Three evolutionary variations optimizing CO₂ capture across cool forests, tropical savannas, and arid deserts.",
    introduction:
      "Because RuBisCO can bind oxygen as well as carbon dioxide—triggering wasteful photorespiration in hot, bright air—lineages evolved spatial (C4) and temporal (CAM) adaptations that concentrate CO₂ around the Calvin cycle.",
    sections: [
      {
        heading: "Comparing the Three Strategies",
        content:
          "C3 plants (~85% of species) fix CO₂ directly into three-carbon 3-PGA inside mesophyll cells. C4 grasses (e.g., maize, sorghum) first trap carbon in mesophyll cells as a four-carbon acid, shuttling it to bundle-sheath cells where RuBisCO operates under elevated CO₂. CAM succulents (e.g., cacti, agave) separate steps in time—opening stomata at cool night to bank organic acids for daytime decarboxylation.",
      },
    ],
    keyFacts: [
      "C4 photosynthesis evolved independently over 60 times across flowering plant lineages.",
      "CAM plants conserve substantial water per unit carbon fixed compared with C3 species in arid habitats.",
    ],
    examples: ["C3 woodland oaks and wheat", "C4 tropical maize and savanna grasses", "CAM desert cacti and epiphytic bromeliads"],
    relatedTopics: ["calvin-cycle", "stomata-guard-cells", "extreme-adaptations", "deserts"],
    visual: { kind: "leaf-cross", caption: "Spatial (C4) and temporal (CAM) carbon-concentrating adaptations" },
    sources: [SOURCES.openstaxCh8_3, SOURCES.labxchangeNcertCh13],
  },
];
