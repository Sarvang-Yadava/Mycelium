export type LeafLabStageId =
  | "intro"
  | "anatomy"
  | "stomata"
  | "chloroplast"
  | "light"
  | "calvin"
  | "lab"
  | "greenhouse";

export interface LeafLabStage {
  id: LeafLabStageId;
  shortLabel: string;
  label: string;
  index: string;
  mission: string;
  defaultNote: string;
  hint: string;
  topicId: string;
}

export const LEAF_LAB_STAGES: LeafLabStage[] = [
  {
    id: "intro",
    shortLabel: "Enter",
    label: "Enter the Leaf",
    index: "01",
    mission: "Observe sunlight, water, CO₂, and O₂ around the living leaf, then dive inside a stoma.",
    defaultNote:
      "I climbed up from the roots to show you what plants do with the water we sent! Watch how veins carry water outward while sunlight powers every blade.",
    hint: "Press 'Enter the Leaf' to zoom smoothly through an open stoma into the leaf cutaway.",
    topicId: "photosynthesis",
  },
  {
    id: "anatomy",
    shortLabel: "Anatomy",
    label: "Leaf Anatomy",
    index: "02",
    mission: "Click structures in the leaf cutaway and zoom from Leaf → Tissue → Cell → Chloroplast.",
    defaultNote:
      "A leaf is remarkably thin yet layered like a living solar factory. Tap any labeled layer or use the zoom trail to travel down into a single chloroplast.",
    hint: "Look closely at the vascular bundle—xylem carries water up from roots, while phloem ships sugars back down to me and the fungi!",
    topicId: "mesophyll-tissues",
  },
  {
    id: "stomata",
    shortLabel: "Stomata",
    label: "Stomata Game",
    index: "03",
    mission: "Predict how guard cells respond across 4 scenarios, then experiment with Water, Light, and CO₂.",
    defaultNote:
      "Stomata face a constant trade-off: open wide to welcome CO₂ for sugar-making, and water vapor quietly escapes into drier air.",
    hint: "Light encourages opening, but water stress triggers abscisic acid signaling to close guard cells—light alone never tells the whole story.",
    topicId: "stomata-guard-cells",
  },
  {
    id: "chloroplast",
    shortLabel: "Chloroplast",
    label: "Chloroplast",
    index: "04",
    mission: "Inspect all 7 chloroplast parts, then launch into the Light Reactions or Calvin Cycle.",
    defaultNote:
      "Inside every mesophyll cell sit dozens of chloroplasts—ancient descendants of photosynthetic bacteria with folded green stacks called grana.",
    hint: "Notice the two neighborhoods: stacked thylakoid membranes host the Light Reactions, while the fluid stroma hosts the Calvin Cycle.",
    topicId: "chloroplasts-chlorophyll",
  },
  {
    id: "light",
    shortLabel: "Light Rxns",
    label: "Light Reactions",
    index: "05",
    mission: "Step through all 8 stages of photon capture across Photosystem II, ATP synthase, and Photosystem I.",
    defaultNote:
      "Sunlight never builds sugar directly! First it drives electrons along the thylakoid membrane to split water and recharge ATP and NADPH.",
    hint: "Try clicking the thylakoid components or turning on 0.5× Slow Speed to watch protons spin ATP synthase.",
    topicId: "light-dependent-reactions",
  },
  {
    id: "calvin",
    shortLabel: "Calvin Cycle",
    label: "Calvin Cycle",
    index: "06",
    mission: "Complete the guided carbon-fixation challenge in the stroma to see how G3P leaves the cycle.",
    defaultNote:
      "Welcome to the fluid stroma! No photons hit here directly—instead, the cycle spends ATP and NADPH from the light reactions to build three-carbon G3P.",
    hint: "Remember: one turn does NOT pop out a whole glucose molecule. Three CO₂ entries yield one net G3P precursor for carbohydrates.",
    topicId: "calvin-cycle",
  },
  {
    id: "lab",
    shortLabel: "Plant Lab",
    label: "Photosynthesis Lab",
    index: "07",
    mission: "Run all 4 guided experiments, adjust environmental sliders, and record observations.",
    defaultNote:
      "This living model is qualitative, not a laboratory meter—it shows how whichever factor is scarcest sets the pace of carbon fixation.",
    hint: "Crank up light while keeping CO₂ low to watch the rate hit a flat plateau! Compare trials to spot the limiting factor.",
    topicId: "limiting-factors",
  },
  {
    id: "greenhouse",
    shortLabel: "Greenhouse",
    label: "Greenhouse Rescue",
    index: "08",
    mission: "Diagnose and stabilize all 5 struggling greenhouse zones to earn your Botanical Steward badge.",
    defaultNote:
      "Our conservatory plants need your help! Read each zone's visual cues carefully—I'll give clues if conditions drift off balance.",
    hint: "No fail screens here: adjust the controls, test your hypothesis, and watch how the greenhouse leaves respond.",
    topicId: "c3-c4-cam-pathways",
  },
];

export interface LeafAnatomyPart {
  id: string;
  name: string;
  layer: string;
  role: string;
  detail: string;
  mycoNote: string;
  topicId: string;
}

export const LEAF_ANATOMY_PARTS: LeafAnatomyPart[] = [
  {
    id: "cuticle",
    name: "Waxy Cuticle",
    layer: "Surface Coat",
    role: "Seals the leaf exterior against uncontrolled water evaporation.",
    detail:
      "A thin hydrophobic layer of cutin and waxes secreted by epidermal cells. It is transparent so visible sunlight reaches chloroplasts underneath while drastically slowing non-stomatal drying.",
    mycoNote: "Think of this as a clear botanical raincoat—it keeps precious xylem water locked inside the blade!",
    topicId: "leaves",
  },
  {
    id: "upper-epidermis",
    name: "Upper Epidermis",
    layer: "Dermal Tissue",
    role: "Protects internal photosynthetic tissues while transmitting light.",
    detail:
      "A tightly interlocking single sheet of mostly chloroplast-free cells. Its transparent vacuoles act like clear skylights shielding delicate mesophyll cells below from microbes and abrasion.",
    mycoNote: "Notice there are almost no green dots here—this layer stays clear so photons glide straight down to the palisade cells.",
    topicId: "plant-tissues",
  },
  {
    id: "palisade",
    name: "Palisade Mesophyll",
    layer: "Ground Tissue",
    role: "Primary light-harvesting columns densely packed with chloroplasts.",
    detail:
      "Tall vertical parenchyma cells arranged side by side right below the upper epidermis. Under intense midday light, chloroplasts can even glide toward side walls to avoid photodamage.",
    mycoNote: "Here's where most photons get caught! Each tall column can hold dozens of shimmering green chloroplasts.",
    topicId: "mesophyll-tissues",
  },
  {
    id: "spongy",
    name: "Spongy Mesophyll",
    layer: "Ground Tissue",
    role: "Loosely packed photosynthetic cells surrounding gas-diffusion corridors.",
    detail:
      "Irregularly rounded cells with abundant cell surface area exposed to internal air pockets. They perform photosynthesis using filtered light while letting CO₂ dissolve into wet cell walls.",
    mycoNote: "The open architecture here acts like a microscopic lung, speeding gases between stomata and chloroplasts.",
    topicId: "mesophyll-tissues",
  },
  {
    id: "air-spaces",
    name: "Intercellular Air Spaces",
    layer: "Gas Channels",
    role: "Continuous internal chambers for CO₂ inflow and water vapor outflow.",
    detail:
      "Interconnected pockets between spongy cells allow atmospheric CO₂ entering through stomata to diffuse swiftly in gas phase rather than slowly through water.",
    mycoNote: "Water vapor saturates these tiny chambers before drifting out through open stomata—creating the pull for xylem sap!",
    topicId: "transpiration",
  },
  {
    id: "vascular-bundle",
    name: "Vascular Bundle (Vein)",
    layer: "Transport Tissue",
    role: "Houses xylem and phloem pipelines plus mechanical bundle-sheath support.",
    detail:
      "Visible externally as branching leaf veins, each bundle delivers water and dissolved minerals from the roots and carries freshly synthesized sugars outward to growing stems, fruits, and roots.",
    mycoNote: "This highway connects my soil neighborhood directly to the sunlit leaf blade!",
    topicId: "stems",
  },
  {
    id: "xylem",
    name: "Xylem Conduits",
    layer: "Vascular Tissue",
    role: "Delivers water and dissolved mineral ions upward from roots.",
    detail:
      "Hollow, dead, lignin-reinforced tubes operating under negative tension pulled by leaf transpiration. Cohesion between hydrogen-bonded water molecules lifts sap tens of meters skyward.",
    mycoNote: "Every drop of water I helped roots gather in the soil arrives here through lignified xylem tubes.",
    topicId: "xylem-water-transport",
  },
  {
    id: "phloem",
    name: "Phloem Sieve Tubes",
    layer: "Vascular Tissue",
    role: "Exports photosynthetic sucrose from leaves to roots, seeds, and fungi.",
    detail:
      "Living sieve-tube elements paired with companion cells. Loading sucrose creates osmotic turgor that drives pressure flow toward lower-pressure 'sink' tissues underground.",
    mycoNote: "That's the sweet return ticket! Phloem carries carbon sugars down toward root tips and mycorrhizal partners.",
    topicId: "phloem-translocation",
  },
  {
    id: "lower-epidermis",
    name: "Lower Epidermis",
    layer: "Dermal Tissue",
    role: "Shaded protective skin studded with gas-exchange pores.",
    detail:
      "Because the underside receives less direct solar heating, most broadleaved terrestrial plants concentrate stomata here to reduce excessive water vapor loss.",
    mycoNote: "Hiding stomata in the shade of the lower surface helps keep the leaf cooler during dry afternoons.",
    topicId: "leaves",
  },
  {
    id: "stomata",
    name: "Stomatal Pore",
    layer: "Gas Exchange Valve",
    role: "Regulated opening connecting leaf air spaces to the outside atmosphere.",
    detail:
      "Through this adjustable pore, carbon dioxide diffuses inward for the Calvin cycle while oxygen and transpired water vapor diffuse outward.",
    mycoNote: "Click 'Enter Stomata Game' or use the zoom trail to watch guard cells open and close this pore!",
    topicId: "stomata-guard-cells",
  },
  {
    id: "guard-cells",
    name: "Guard Cells",
    layer: "Epidermal Valve Pair",
    role: "Turgor-controlled paired cells that open and close each stoma.",
    detail:
      "Unlike surrounding epidermal cells, guard cells contain chloroplasts and thickened inner walls. Active K⁺ uptake pulls water in so they bow open; abscisic acid triggers efflux so they relax shut.",
    mycoNote: "Smart tiny engineers—pumping potassium ions shifts water pressure to swing the doorway open or closed!",
    topicId: "stomata-guard-cells",
  },
];

export interface StomataScenario {
  id: string;
  label: string;
  title: string;
  conditions: string;
  water: number;
  light: number;
  co2: number;
  options: { id: string; label: string }[];
  correctOptionId: string;
  outcomeSummary: string;
  scienceCaveat: string;
  mycoClue: string;
}

export const STOMATA_SCENARIOS: StomataScenario[] = [
  {
    id: "bright-wet",
    label: "A",
    title: "Morning Sun & Moist Soil",
    conditions: "Bright light · Adequate soil water · Moderate ambient CO₂",
    water: 82,
    light: 85,
    co2: 45,
    options: [
      { id: "open", label: "Stomata open wide for CO₂ uptake" },
      { id: "closed", label: "Stomata seal tightly shut" },
    ],
    correctOptionId: "open",
    outcomeSummary:
      "With ample soil moisture maintaining guard-cell turgor and active photosynthesis lowering internal CO₂, stomata typically open to admit atmospheric carbon dioxide while releasing transpired water vapor.",
    scienceCaveat:
      "Exact aperture still varies by species, humidity, and internal leaf CO₂ levels—light is only one input.",
    mycoClue: "Look at the root zone: plenty of water keeps guard cells plump and turgid while blue light cues ion uptake.",
  },
  {
    id: "low-water",
    label: "B",
    title: "Midday Soil Drought",
    conditions: "Bright sun · Very low soil water · Declining leaf turgor",
    water: 16,
    light: 88,
    co2: 50,
    options: [
      { id: "open", label: "Stay wide open because it's sunny" },
      { id: "closed", label: "Partially or fully close to conserve water" },
    ],
    correctOptionId: "closed",
    outcomeSummary:
      "Even under bright sunlight, low water availability triggers abscisic acid signaling that drives potassium ions out of guard cells. Loss of turgor narrows or closes the pore, cutting vapor loss at the cost of reduced CO₂ intake.",
    scienceCaveat:
      "Because stomata close, photosynthesis slows—demonstrating that water stress limits plants via gas exchange, not just as a reactant.",
    mycoClue: "Even bright sun cannot override dehydration! What hormone warns guard cells to protect the plant's water supply?",
  },
  {
    id: "darkness",
    label: "C",
    title: "Cool Night (C3 Leaf)",
    conditions: "No sunlight · Adequate water · Little carbon demand",
    water: 75,
    light: 6,
    co2: 65,
    options: [
      { id: "open", label: "Open wide despite darkness" },
      { id: "closed", label: "Narrow/close to prevent idle water loss" },
    ],
    correctOptionId: "closed",
    outcomeSummary:
      "In most C3 plants, light-dependent reactions pause at night and internal CO₂ rises from respiration. Guard cells typically relax and close to save water when sugars cannot be synthesized.",
    scienceCaveat:
      "Important exception: desert CAM succulents reverse this timing, opening stomata during cool humid nights to bank CO₂ as organic acids!",
    mycoClue: "For a typical C3 woodland leaf with no photons arriving, keeping the doorway wide open only wastes water.",
  },
  {
    id: "evaporative",
    label: "D",
    title: "Hot, Dry Breezy Afternoon",
    conditions: "Strong sun · Moderate water · High evaporative demand",
    water: 38,
    light: 92,
    co2: 40,
    options: [
      { id: "partial", label: "Moderate narrowing to balance CO₂ & loss" },
      { id: "max", label: "Open to 100% maximum aperture" },
    ],
    correctOptionId: "partial",
    outcomeSummary:
      "High vapor pressure deficit accelerates transpiration rapidly. Many plants respond with partial stomatal closure—a dynamic compromise that limits runaway water loss while maintaining modest carbon uptake.",
    scienceCaveat:
      "Species differ dramatically along the isohydric–anisohydric spectrum in how aggressively they narrow stomata under heat.",
    mycoClue: "When dry air pulls vapor out faster than roots can resupply xylem, all-or-nothing isn't the only response.",
  },
];

export interface ChloroplastPart {
  id: string;
  name: string;
  location: string;
  role: string;
  detail: string;
  mycoNote: string;
  portal?: "light" | "calvin";
}

export const CHLOROPLAST_PARTS: ChloroplastPart[] = [
  {
    id: "outer-membrane",
    name: "Outer Membrane",
    location: "Envelope Exterior",
    role: "Smooth, fairly permeable lipid bilayer enclosing the organelle.",
    detail:
      "Contains porin channels permitting small metabolites and ions to pass between the plant cell's cytosol and the intermembrane space.",
    mycoNote: "Double membranes are a clue to ancient history—chloroplasts descend from free-living cyanobacteria engulfed long ago!",
  },
  {
    id: "inner-membrane",
    name: "Inner Membrane",
    location: "Envelope Interior",
    role: "Selectively permeable barrier housing specialized transport proteins.",
    detail:
      "Closely regulates export of three-carbon sugar precursors (such as G3P/triose phosphates) out into the cytoplasm for sucrose synthesis.",
    mycoNote: "Think of this as the customs gate checking which molecules enter or leave the stroma.",
  },
  {
    id: "stroma",
    name: "Stroma",
    location: "Aqueous Matrix",
    role: "Enzyme-rich fluid housing RuBisCO, chloroplast DNA, and the Calvin cycle.",
    detail:
      "This clear internal space surrounds thylakoid stacks. It stores starch grains, ribosomes, ATP, NADPH, and every enzyme required to fix CO₂ into G3P.",
    mycoNote: "Ready for carbon fixation? The Calvin cycle runs right inside this calm fluid room!",
    portal: "calvin",
  },
  {
    id: "thylakoid-membrane",
    name: "Thylakoid Membrane",
    location: "Internal Folded Sheet",
    role: "Pigment-packed bilayer housing Photosystems II & I, ETC, and ATP synthase.",
    detail:
      "Chlorophyll a, chlorophyll b, and protective carotenoids sit anchored in protein complexes embedded across this membrane, separating stroma from lumen.",
    mycoNote: "This is the solar-panel fabric where light reactions convert photon energy into ATP and NADPH!",
    portal: "light",
  },
  {
    id: "thylakoid-lumen",
    name: "Thylakoid Lumen",
    location: "Enclosed Interior",
    role: "Acidic proton reservoir where water splitting releases O₂.",
    detail:
      "Water oxidation and cytochrome b6f proton pumping fill this narrow interior with H⁺ ions. Their steep concentration gradient powers ATP synthase.",
    mycoNote: "The enclosed lumen traps H⁺ protons like water behind a miniature hydroelectric dam.",
    portal: "light",
  },
  {
    id: "grana",
    name: "Grana (Stacks)",
    location: "Stacked Disks",
    role: "Tight coin-like stacks maximizing membrane area for light capture.",
    detail:
      "Stacking dozens of flat thylakoid disks dramatically increases chlorophyll density per chloroplast—especially pronounced inside shade-adapted leaves.",
    mycoNote: "Forest-floor ferns often build extra-tall grana stacks to catch every stray fleck of sunlight filtering through my canopy!",
    portal: "light",
  },
  {
    id: "stroma-lamellae",
    name: "Stroma Lamellae",
    location: "Bridging Channels",
    role: "Tubular membrane bridges linking adjacent grana stacks together.",
    detail:
      "Keeps all thylakoid lumens connected as one continuous interior space while housing much of Photosystem I and ATP synthase facing the stroma.",
    mycoNote: "These graceful corridors wire separate grana stacks into a single integrated chloroplast grid.",
  },
];

export interface LightReactionStep {
  id: string;
  index: number;
  title: string;
  shortTitle: string;
  focusPart: "ps2" | "water" | "etc" | "proton" | "atp" | "ps1" | "nadph";
  summary: string;
  mycoNote: string;
}

export const LIGHT_REACTION_STEPS: LightReactionStep[] = [
  {
    id: "ps2-photon",
    index: 1,
    title: "Photons Strike Photosystem II",
    shortTitle: "PSII Photon",
    focusPart: "ps2",
    summary:
      "Antenna pigments (chlorophyll a, b, and carotenoids) funnel absorbed light energy into reaction-center chlorophyll P680 inside Photosystem II.",
    mycoNote: "Boom—a packet of sunlight lifts an electron to a higher energy level! Notice PSII runs FIRST even though it's numbered II.",
  },
  {
    id: "water-split",
    index: 2,
    title: "Water Oxidation & O₂ Release",
    shortTitle: "Split H₂O",
    focusPart: "water",
    summary:
      "An oxygen-evolving complex splits 2 H₂O into 4 electrons (replacing those lost by P680), 4 protons (H⁺) inside the lumen, and 1 molecule of O₂ gas.",
    mycoNote: "Here is where breathable oxygen comes from—water molecules pulled up from the soil, NOT carbon dioxide!",
  },
  {
    id: "electron-transport",
    index: 3,
    title: "Electron Transport Chain",
    shortTitle: "ETC Flow",
    focusPart: "etc",
    summary:
      "Energized electrons hop through plastoquinone, cytochrome b6f, and plastocyanin, releasing free energy along the thylakoid membrane.",
    mycoNote: "Like a ball rolling downhill in controlled steps, electrons give up small bursts of energy along the way.",
  },
  {
    id: "proton-gradient",
    index: 4,
    title: "Proton (H⁺) Gradient Builds",
    shortTitle: "H⁺ Gradient",
    focusPart: "proton",
    summary:
      "Energy released at cytochrome b6f pumps additional H⁺ ions from the stroma into the thylakoid lumen, lowering lumen pH.",
    mycoNote: "Water splitting plus proton pumping fills the narrow lumen with crowded H⁺ ions eager to flow back out!",
  },
  {
    id: "atp-synthase",
    index: 5,
    title: "ATP Synthase Spins",
    shortTitle: "Make ATP",
    focusPart: "atp",
    summary:
      "Protons rush down their electrochemical gradient through ATP synthase back into the stroma, turning its rotor to bind ADP + Pᵢ into ATP.",
    mycoNote: "Watch that molecular turbine spin—stored proton energy gets neatly stamped into chemical ATP!",
  },
  {
    id: "ps1-photon",
    index: 6,
    title: "Photons Re-Energize Photosystem I",
    shortTitle: "PSI Photon",
    focusPart: "ps1",
    summary:
      "Now low on energy, electrons arrive at reaction center P700 inside Photosystem I, where a second photon boosts them up again.",
    mycoNote: "A second splash of sunlight gives the tired electrons one more boost toward their final carrier!",
  },
  {
    id: "nadph-formation",
    index: 7,
    title: "NADP⁺ Reduced to NADPH",
    shortTitle: "Make NADPH",
    focusPart: "nadph",
    summary:
      "Ferredoxin passes high-energy electrons to NADP⁺ reductase on the stromal side, converting NADP⁺ + H⁺ into electron-carrying NADPH.",
    mycoNote: "Both energy shuttles—ATP and NADPH—are now charged inside the stroma for the Calvin Cycle!",
  },
  {
    id: "coupled-handoff",
    index: 8,
    title: "Ready for the Calvin Cycle",
    shortTitle: "Handoff",
    focusPart: "atp",
    summary:
      "O₂ exits through stomata, while ATP and NADPH remain inside the stroma ready to reduce incoming CO₂ into carbohydrate precursors.",
    mycoNote: "What a relay! Water split, oxygen released, ATP and NADPH delivered right to the carbon-fixing team.",
  },
];

export interface CalvinQuizStep {
  id: string;
  phase: "fixation" | "reduction" | "exit" | "regeneration";
  title: string;
  prompt: string;
  options: { id: string; label: string }[];
  correctId: string;
  explanation: string;
  mycoHint: string;
}

export const CALVIN_STEPS: CalvinQuizStep[] = [
  {
    id: "acceptor",
    phase: "fixation",
    title: "1 · Carbon Fixation Acceptor",
    prompt: "Which 5-carbon molecule inside the stroma accepts incoming CO₂?",
    options: [
      { id: "rubp", label: "RuBP (5-carbon)" },
      { id: "g3p", label: "G3P (3-carbon)" },
      { id: "glucose", label: "Glucose (6-carbon)" },
    ],
    correctId: "rubp",
    explanation:
      "Three 5-carbon RuBP molecules each accept one CO₂, briefly forming unstable 6-carbon intermediates that immediately split into six 3-carbon 3-PGA molecules.",
    mycoHint: "Look at the molecule waiting at the top of the cycle—it holds five carbon beads ready for one CO₂!",
  },
  {
    id: "enzyme",
    phase: "fixation",
    title: "2 · Carbon-Fixing Enzyme",
    prompt: "Which abundant enzyme catalyzes the attachment of CO₂ to RuBP?",
    options: [
      { id: "atp-synthase", label: "ATP synthase" },
      { id: "rubisco", label: "RuBisCO" },
      { id: "chlorophyll", label: "Chlorophyll a" },
    ],
    correctId: "rubisco",
    explanation:
      "RuBisCO (ribulose-1,5-bisphosphate carboxylase/oxygenase) is the most abundant protein enzyme on Earth and anchors terrestrial carbon fixation.",
    mycoHint: "ATP synthase spins in the thylakoid membrane. Which enzyme floats in the stroma fixing carbon?",
  },
  {
    id: "energy-input",
    phase: "reduction",
    title: "3 · Reduction Power",
    prompt: "Which light-reaction products convert 3-PGA into energy-rich G3P?",
    options: [
      { id: "atp-nadph", label: "ATP and NADPH" },
      { id: "o2-h2o", label: "O₂ and H₂O" },
      { id: "photons", label: "Direct photons of red light" },
    ],
    correctId: "atp-nadph",
    explanation:
      "The Calvin cycle does not absorb light directly, yet it depends completely on ATP (energy) and NADPH (reducing electrons) supplied continuously by the light reactions.",
    mycoHint: "Remember what the thylakoids just handed off into the stroma—two charged energy shuttles!",
  },
  {
    id: "net-output",
    phase: "exit",
    title: "4 · Carbohydrate Precursor Export",
    prompt: "After 3 CO₂ enter the cycle, what leaves as net biosynthetic output?",
    options: [
      { id: "one-g3p", label: "1 net G3P (3-carbon precursor)" },
      { id: "one-glucose", label: "1 finished glucose immediately" },
      { id: "six-rubp", label: "6 spare RuBP molecules" },
    ],
    correctId: "one-g3p",
    explanation:
      "Of six 3-carbon G3P molecules formed, only one exits for building sugars (such as glucose, sucrose, or starch via downstream pathways). Five stay inside the cycle!",
    mycoHint: "Count the carbons! Three CO₂ bring in only 3 carbon atoms—too few for a 6-carbon glucose in one turn.",
  },
  {
    id: "regen",
    phase: "regeneration",
    title: "5 · Keeping the Cycle Turning",
    prompt: "Why do the remaining 5 G3P stay in the stroma?",
    options: [
      { id: "regen-rubp", label: "ATP rearranges them to regenerate 3 RuBP" },
      { id: "split-o2", label: "To split water and release oxygen" },
      { id: "diffuse-out", label: "To exit out through leaf stomata" },
    ],
    correctId: "regen-rubp",
    explanation:
      "Using additional ATP, enzymatic steps recycle 5 three-carbon G3P molecules (15 carbons) back into 3 five-carbon RuBP acceptors (15 carbons) so carbon fixation continues.",
    mycoHint: "It's a cycle—without rebuilding the 5-carbon acceptor molecule, incoming CO₂ would have nowhere to land!",
  },
];

export interface LabExperiment {
  id: "light" | "co2" | "water" | "temperature";
  label: string;
  title: string;
  prompt: string;
  setup: { light: number; co2: number; water: number; temperature: number };
  focusFactor: "light" | "co2" | "water" | "temperature";
  explanation: string;
  mycoNote: string;
}

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: "light",
    label: "Exp A",
    title: "Light Intensity & Saturation Plateau",
    prompt: "Keep CO₂ moderate (40) and slowly sweep Light from 10 to 95. Notice when the curve flattens!",
    setup: { light: 20, co2: 40, water: 80, temperature: 24 },
    focusFactor: "light",
    explanation:
      "Under dim light, photon capture limits photosynthesis steeply. Beyond the saturation zone, adding extra light yields little gain because CO₂ availability or enzyme capacity becomes the limiting factor.",
    mycoNote: "Try sliding Light past 70 while CO₂ sits at 40—notice the curve goes flat! Now raise CO₂ to unlock it.",
  },
  {
    id: "co2",
    label: "Exp B",
    title: "Carbon Dioxide Availability",
    prompt: "Keep Light high (85) and adjust CO₂ from 10 to 95 to observe carbon-limited fixation.",
    setup: { light: 85, co2: 18, water: 80, temperature: 24 },
    focusFactor: "co2",
    explanation:
      "Even with abundant photons and water, scarce CO₂ starves RuBisCO inside the stroma. Elevating CO₂ raises the qualitative rate until light capture, water status, or temperature constrains the system.",
    mycoNote: "Plenty of sunlight won't help if the Calvin cycle is waiting for carbon dioxide deliveries!",
  },
  {
    id: "water",
    label: "Exp C",
    title: "Water Availability & Stomatal Closure",
    prompt: "Reduce Water from 85 down toward 15 and watch stomatal aperture restrict gas exchange.",
    setup: { light: 80, co2: 65, water: 28, temperature: 25 },
    focusFactor: "water",
    explanation:
      "Low water depresses photosynthesis primarily by triggering stomatal closure and reduced leaf turgor—restricting CO₂ entry—not merely because water is a chemical reactant in Photosystem II.",
    mycoNote: "Look at how closely roots and leaves cooperate: dry soil shuts the leaf pores even when the sun is bright!",
  },
  {
    id: "temperature",
    label: "Exp D",
    title: "Temperature & Thermal Optimum",
    prompt: "Sweep Temperature from 5 °C to 44 °C to inspect the enzyme-driven rise and heat decline.",
    setup: { light: 80, co2: 70, water: 80, temperature: 10 },
    focusFactor: "temperature",
    explanation:
      "Photosynthetic enzymes accelerate as temperatures rise toward a moderate optimum. Excessive heat disrupts enzyme conformation, increases photorespiration in C3 leaves, and stresses thylakoid membranes.",
    mycoNote: "Unlike light, turning temperature up forever breaks things—find the gentle peak where enzymes thrive!",
  },
];

/**
 * Transparent qualitative educational model (0–100 relative index — NOT calibrated biological data).
 * Demonstrates Blackman's law of limiting factors, drought stomatal coupling, and enzyme thermal optimum.
 */
export function computeQualitativeRate(params: {
  light: number;
  co2: number;
  water: number;
  temperature: number;
}): {
  rate: number;
  limitingFactor: "Light" | "CO₂" | "Water / Stomata" | "Temperature" | "Balanced";
  stomataOpenPct: number;
  lightTerm: number;
  co2Term: number;
  waterTerm: number;
  tempTerm: number;
} {
  // Rectangular hyperbola saturation (qualitative shape)
  const lightTerm = params.light <= 0 ? 0 : (params.light / (params.light + 24)) * 1.24;
  const co2Term = params.co2 <= 0 ? 0 : (params.co2 / (params.co2 + 26)) * 1.26;
  const waterTerm = Math.max(0.06, Math.min(1, (params.water - 8) / 62));

  // Unimodal enzyme thermal curve peaking around ~24–26 °C
  const tempDiff = params.temperature - 25;
  const tempTerm =
    params.temperature < 25
      ? Math.max(0.08, Math.exp(-(tempDiff * tempDiff) / 260))
      : Math.max(0.05, Math.exp(-(tempDiff * tempDiff) / 145));

  const boundedLight = Math.min(1, lightTerm);
  const boundedCo2 = Math.min(1, co2Term);

  // Smooth soft-minimum limiting factor combination
  const rawMin = Math.min(boundedLight, boundedCo2, waterTerm);
  const rate = Math.round(
    Math.max(0, Math.min(100, (rawMin * 0.78 + (boundedLight * boundedCo2 * waterTerm) * 0.22) * tempTerm * 100))
  );

  // Stomatal opening responds to light AND water stress
  const stomataOpenPct = Math.round(
    Math.max(4, Math.min(100, waterTerm * (0.2 + 0.8 * Math.min(1, params.light / 60)) * 100))
  );

  const candidates: Array<{
    name: "Light" | "CO₂" | "Water / Stomata" | "Temperature";
    score: number;
  }> = [
    { name: "Light", score: boundedLight },
    { name: "CO₂", score: boundedCo2 },
    { name: "Water / Stomata", score: waterTerm },
    { name: "Temperature", score: tempTerm },
  ];
  candidates.sort((a, b) => a.score - b.score);

  const limitingFactor = candidates[0].score > 0.84 ? "Balanced" : candidates[0].name;

  return {
    rate,
    limitingFactor,
    stomataOpenPct,
    lightTerm: Math.round(boundedLight * 100),
    co2Term: Math.round(boundedCo2 * 100),
    waterTerm: Math.round(waterTerm * 100),
    tempTerm: Math.round(tempTerm * 100),
  };
}

export interface GreenhouseLevel {
  id: string;
  number: number;
  title: string;
  problem: string;
  objective: string;
  initial: { light: number; co2: number; water: number; temperature: number };
  check: (s: { light: number; co2: number; water: number; temperature: number }) => boolean;
  clue: string;
  solvedExplanation: string;
  concept: string;
}

export const GREENHOUSE_LEVELS: GreenhouseLevel[] = [
  {
    id: "dark",
    number: 1,
    title: "The Dark Greenhouse",
    problem: "Shade shutters are stuck low. Leaves look pale in dim light despite moist soil and fresh air.",
    objective: "Raise Light into a healthy growing zone (≥ 65) while keeping other factors stable.",
    initial: { light: 12, co2: 68, water: 78, temperature: 23 },
    check: (s) => s.light >= 65,
    clue: "Photosystem II barely gets any photons! Look at the Light dial—chlorophyll needs brighter illumination.",
    solvedExplanation:
      "Restoring light restarts photon absorption in Photosystems II & I, rebuilding ATP and NADPH flow for carbon fixation.",
    concept: "Light-limited photosynthesis",
  },
  {
    id: "co2",
    number: 2,
    title: "The CO₂ Shortage",
    problem: "The glasshouse stayed sealed all morning under bright lamps. Photosynthesis stalled at a stubborn plateau.",
    objective: "Increase CO₂ availability (≥ 60) so the Calvin cycle isn't starved of carbon.",
    initial: { light: 82, co2: 14, water: 78, temperature: 24 },
    check: (s) => s.co2 >= 60 && s.light >= 55,
    clue: "Sunlamps are blazing, yet sugars aren't flowing—what gas must diffuse through stomata to feed RuBisCO?",
    solvedExplanation:
      "Venting fresh air restores atmospheric CO₂ around the leaf, lifting the plateau described by Blackman's law of limiting factors.",
    concept: "Carbon dioxide limiting factor",
  },
  {
    id: "water",
    number: 3,
    title: "The Water Crisis",
    problem: "Irrigation pipes clogged overnight. Leaves are drooping and stomata have sealed shut under bright lamps.",
    objective: "Restore Water availability (≥ 65) without overheating the conservatory.",
    initial: { light: 78, co2: 66, water: 14, temperature: 25 },
    check: (s) => s.water >= 65,
    clue: "Drought closes guard cells via abscisic acid! Give the roots enough water so leaf turgor returns.",
    solvedExplanation:
      "Rehydrating roots refills xylem conduits and restores guard-cell turgor, reopening stomata for gas exchange.",
    concept: "Water status & stomatal regulation",
  },
  {
    id: "temp",
    number: 4,
    title: "The Temperature Problem",
    problem: "A stuck heater pushed the glasshouse near 41 °C. Enzymes are stressed despite plenty of water, light, and CO₂.",
    objective: "Bring Temperature into a gentle optimal band (19–29 °C).",
    initial: { light: 76, co2: 70, water: 74, temperature: 41 },
    check: (s) => s.temperature >= 19 && s.temperature <= 29,
    clue: "Too hot! High heat destabilizes enzymes and boosts wasteful photorespiration in C3 leaves.",
    solvedExplanation:
      "Cooling the conservatory toward ~24 °C restores enzyme conformation and membrane stability across the stroma and thylakoids.",
    concept: "Enzyme thermal optimum",
  },
  {
    id: "complete",
    number: 5,
    title: "The Complete System",
    problem: "Power flickered across every sensor. Light is dim, air is stale, soil is drying, and temperatures swung cold!",
    objective: "Balance ALL four interacting factors simultaneously (Light ≥ 65, CO₂ ≥ 60, Water ≥ 65, Temp 20–28 °C).",
    initial: { light: 22, co2: 20, water: 28, temperature: 9 },
    check: (s) =>
      s.light >= 65 && s.co2 >= 60 && s.water >= 65 && s.temperature >= 20 && s.temperature <= 28,
    clue: "Check the qualitative limiting-factor readout in the simulation—lift the lowest factor one step at a time until all four read green!",
    solvedExplanation:
      "Balanced photons, root-supplied water, open-stomata CO₂, and comfortable warmth connect thylakoid energy capture directly to Calvin-cycle G3P synthesis.",
    concept: "Integrated whole-plant homeostasis",
  },
];
