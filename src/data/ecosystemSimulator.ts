export type EcosystemModeId =
  | "intro"
  | "sandbox"
  | "foodweb"
  | "pollination"
  | "decomposition"
  | "simulate"
  | "restore";

export type OrganismGroup =
  | "producer"
  | "primary"
  | "secondary"
  | "predator"
  | "pollinator"
  | "decomposer";

export type SeasonId = "spring" | "summer" | "autumn" | "winter";

export interface EcosystemSpecies {
  id: string;
  name: string;
  scientificName: string;
  group: OrganismGroup;
  habitat: "land" | "canopy" | "stream" | "underground";
  role: string;
  dependsOn: string[];
  supports: string[];
  requirement?: string;
  x: number;
  y: number;
  color: string;
  topicId: string;
  mycoLine: string;
}

export const ECOSYSTEM_SPECIES: EcosystemSpecies[] = [
  // Producers
  {
    id: "oak",
    name: "White Oak",
    scientificName: "Quercus alba",
    group: "producer",
    habitat: "canopy",
    role: "Canopy producer capturing sunlight, storing carbon, and sheltering nesting fauna.",
    dependsOn: ["Sunlight", "Soil water", "Mineral nutrients"],
    supports: ["Caterpillars", "Birds", "Fungi", "Deer"],
    x: 13,
    y: 32,
    color: "#3f7548",
    topicId: "forests",
    mycoLine: "Canopy trees anchor the entire temperate food web by converting sunlight into wood, leaves, and acorns!",
  },
  {
    id: "shrub",
    name: "Elderberry Shrub",
    scientificName: "Sambucus canadensis",
    group: "producer",
    habitat: "land",
    role: "Midstory shrub offering nectar blooms and seasonal berries.",
    dependsOn: ["Sunlight", "Soil moisture", "Pollinators"],
    supports: ["Bees", "Songbirds", "Rabbits", "Deer"],
    x: 24,
    y: 55,
    color: "#528554",
    topicId: "angiosperms",
    mycoLine: "Berry-producing shrubs bridge flowers and birds—feeding pollinators in spring and songbirds in summer!",
  },
  {
    id: "grass",
    name: "Meadow Grass",
    scientificName: "Festuca rubra",
    group: "producer",
    habitat: "land",
    role: "Fast-growing producer stabilizing topsoil with dense fibrous roots.",
    dependsOn: ["Sunlight", "Soil water"],
    supports: ["Grasshoppers", "Rabbits", "Deer"],
    x: 42,
    y: 66,
    color: "#77a663",
    topicId: "grasslands",
    mycoLine: "Fibrous meadow grasses pack rich biomass beneath soil, holding moisture and preventing erosion.",
  },
  {
    id: "wildflower",
    name: "Meadow Wildflower",
    scientificName: "Echinacea / Asteraceae group",
    group: "producer",
    habitat: "land",
    role: "Flowering producer supplying nectar and pollen for diverse insects.",
    dependsOn: ["Sunlight", "Pollinators", "Soil nutrients"],
    supports: ["Bees", "Butterflies", "Moths"],
    x: 62,
    y: 63,
    color: "#e6b89c",
    topicId: "pollination",
    mycoLine: "Notice the bright petals—plants evolved floral displays specifically to recruit moving pollen couriers.",
  },
  {
    id: "pondweed",
    name: "Aquatic Reed",
    scientificName: "Typha / stream vegetation",
    group: "producer",
    habitat: "stream",
    role: "Stream-margin plant oxygenating water and sheltering aquatic larvae.",
    dependsOn: ["Stream water", "Sunlight"],
    supports: ["Frogs", "Dragonflies", "Birds"],
    requirement: "Requires stream habitat",
    x: 82,
    y: 69,
    color: "#4a8b7c",
    topicId: "wetlands",
    mycoLine: "Aquatic plants need standing or flowing water—their roots filter runoff and steady muddy banks!",
  },
  // Primary Consumers
  {
    id: "grasshopper",
    name: "Grasshopper",
    scientificName: "Caelifera",
    group: "primary",
    habitat: "land",
    role: "Herbivorous insect grazing meadow blades and feeding birds and frogs.",
    dependsOn: ["Meadow Grass"],
    supports: ["Frogs", "Songbirds"],
    requirement: "Requires producer vegetation",
    x: 54,
    y: 53,
    color: "#98ba6d",
    topicId: "grasslands",
    mycoLine: "Primary consumers transfer solar energy captured by grass straight up into the animal food web.",
  },
  {
    id: "rabbit",
    name: "Cottontail Rabbit",
    scientificName: "Sylvilagus",
    group: "primary",
    habitat: "land",
    role: "Mammalian herbivore shaping meadow vegetation and sustaining predators.",
    dependsOn: ["Meadow Grass", "Elderberry Shrub"],
    supports: ["Red Fox", "Red-tailed Hawk"],
    requirement: "Requires grasses or shrubs",
    x: 34,
    y: 44,
    color: "#d4c3aa",
    topicId: "grasslands",
    mycoLine: "Healthy plant cover keeps herbivores fed and gives them shelter from patrolling predators.",
  },
  {
    id: "deer",
    name: "White-tailed Deer",
    scientificName: "Odocoileus virginianus",
    group: "primary",
    habitat: "land",
    role: "Large browser pruning saplings, herbs, and shrubs across woodland edges.",
    dependsOn: ["White Oak", "Elderberry Shrub", "Meadow Grass"],
    supports: ["Forest balance via browsing"],
    requirement: "Requires varied woodland producers",
    x: 13,
    y: 66,
    color: "#b8936d",
    topicId: "forests",
    mycoLine: "Without predators or natural limits, heavy browsing can thin out young tree saplings fast!",
  },
  // Secondary Consumers
  {
    id: "frog",
    name: "Green Stream Frog",
    scientificName: "Lithobates clamitans",
    group: "secondary",
    habitat: "stream",
    role: "Amphibian predator consuming insects along moist stream banks.",
    dependsOn: ["Stream water", "Grasshoppers"],
    supports: ["Birds", "Hawks"],
    requirement: "Requires stream water & insect prey",
    x: 86,
    y: 55,
    color: "#5f9c6e",
    topicId: "wetlands",
    mycoLine: "Amphibians tie land and water together—relying on clean stream margins for eggs and insects for food.",
  },
  {
    id: "songbird",
    name: "Woodland Songbird",
    scientificName: "Passeriformes",
    group: "secondary",
    habitat: "canopy",
    role: "Insect-eating and seed-dispersing bird nesting inside leafy crowns.",
    dependsOn: ["White Oak", "Elderberry Shrub", "Grasshoppers"],
    supports: ["Hawks"],
    requirement: "Requires canopy cover or prey",
    x: 33,
    y: 22,
    color: "#e2a769",
    topicId: "seed-dispersal",
    mycoLine: "Birds control insect surges while dispersing berry seeds across miles of forest!",
  },
  // Top Predators
  {
    id: "fox",
    name: "Red Fox",
    scientificName: "Vulpes vulpes",
    group: "predator",
    habitat: "land",
    role: "Omnivorous predator regulating small mammals and scavenging.",
    dependsOn: ["Cottontail Rabbit", "Elderberry Shrub"],
    supports: ["Trophic balance"],
    requirement: "Requires herbivore prey",
    x: 49,
    y: 34,
    color: "#d97d52",
    topicId: "ecological-succession",
    mycoLine: "Predators help stabilize prey browsing—protecting young meadows and woodland regrowth.",
  },
  {
    id: "hawk",
    name: "Red-tailed Hawk",
    scientificName: "Buteo jamaicensis",
    group: "predator",
    habitat: "canopy",
    role: "Apex aerial predator surveying open meadows from canopy perches.",
    dependsOn: ["Cottontail Rabbit", "Woodland Songbird", "Green Stream Frog"],
    supports: ["Trophic balance"],
    requirement: "Requires ample prey base",
    x: 68,
    y: 16,
    color: "#b89069",
    topicId: "forests",
    mycoLine: "High-level predators need wide habitats and steady energy flowing up from abundant producers below.",
  },
  // Pollinators
  {
    id: "bee",
    name: "Bumblebee",
    scientificName: "Bombus",
    group: "pollinator",
    habitat: "land",
    role: "Primary generalist pollinator carrying pollen grains between open blooms.",
    dependsOn: ["Meadow Wildflower", "Elderberry Shrub"],
    supports: ["Flowering reproduction"],
    requirement: "Requires flowering resources",
    x: 66,
    y: 42,
    color: "#f2cf66",
    topicId: "pollination",
    mycoLine: "Look! Fuzzy bodies pick up pollen grains accidentally while sipping nectar—helping cross-pollination!",
  },
  {
    id: "butterfly",
    name: "Butterfly",
    scientificName: "Lepidoptera",
    group: "pollinator",
    habitat: "land",
    role: "Day-flying nectar feeder linking widely spaced meadow blossoms.",
    dependsOn: ["Meadow Wildflower"],
    supports: ["Flowering reproduction", "Birds"],
    requirement: "Requires nectar flowers",
    x: 81,
    y: 30,
    color: "#ef9d52",
    topicId: "pollination",
    mycoLine: "Remember: a single flower visit does not guarantee fertilization—compatible pollen still has to reach the stigma!",
  },
  // Decomposers
  {
    id: "fungi",
    name: "Saprotrophic Fungi",
    scientificName: "Mycota / Mycelial decomposers",
    group: "decomposer",
    habitat: "underground",
    role: "Breaks down tough lignin and cellulose inside fallen litter and logs.",
    dependsOn: ["Dead organic matter", "Soil moisture"],
    supports: ["Nutrient cycling", "Plant uptake"],
    x: 28,
    y: 85,
    color: "#e8dec8",
    topicId: "decomposers",
    mycoLine: "Hey, that's my family! We secrete digestive enzymes outside our hyphae to recycle dead wood gradually.",
  },
  {
    id: "earthworm",
    name: "Earthworm",
    scientificName: "Lumbricina",
    group: "decomposer",
    habitat: "underground",
    role: "Soil detritivore shredding leaf litter and opening aeration burrows.",
    dependsOn: ["Dead leaves", "Moist organic soil"],
    supports: ["Soil structure", "Plant roots"],
    x: 56,
    y: 86,
    color: "#d49380",
    topicId: "soil-biodiversity",
    mycoLine: "Earthworms pull surface leaves downward and tunnel air passages that help living roots breathe!",
  },
];

export interface FoodWebLink {
  from: string;
  to: string;
  kind: "feeding" | "pollination" | "decomposition" | "habitat";
  explanation: string;
}

export const VALID_FOOD_WEB_LINKS: FoodWebLink[] = [
  { from: "grass", to: "grasshopper", kind: "feeding", explanation: "Grasshoppers convert energy stored in grass blades into herbivore biomass." },
  { from: "grass", to: "rabbit", kind: "feeding", explanation: "Rabbits graze meadow grasses directly as primary consumers." },
  { from: "grass", to: "deer", kind: "feeding", explanation: "Meadow grasses and herbs supply seasonal forage for white-tailed deer." },
  { from: "shrub", to: "deer", kind: "feeding", explanation: "Woodland shrubs provide leafy summer browse and winter stems for deer." },
  { from: "oak", to: "deer", kind: "feeding", explanation: "Deer consume oak acorns and browse young tender saplings." },
  { from: "grasshopper", to: "frog", kind: "feeding", explanation: "Stream frogs capture insect prey, shifting energy upward." },
  { from: "grasshopper", to: "songbird", kind: "feeding", explanation: "Songbirds rely heavily on insects, especially when feeding chicks." },
  { from: "rabbit", to: "fox", kind: "feeding", explanation: "Predators like foxes regulate herbivore populations." },
  { from: "rabbit", to: "hawk", kind: "feeding", explanation: "Hawks hunt open-meadow mammals from high perches." },
  { from: "songbird", to: "hawk", kind: "feeding", explanation: "Secondary consumers also transfer energy to apex raptors." },
  { from: "frog", to: "hawk", kind: "feeding", explanation: "Raptors occasionally take stream-margin amphibians as prey." },
  { from: "shrub", to: "songbird", kind: "feeding", explanation: "Berries feed woodland birds while dispersing seeds." },
  { from: "wildflower", to: "bee", kind: "pollination", explanation: "Bees sip nectar and transfer pollen between compatible blooms." },
  { from: "shrub", to: "bee", kind: "pollination", explanation: "Elderberry flowers attract native bees gathering spring pollen and nectar." },
  { from: "wildflower", to: "butterfly", kind: "pollination", explanation: "Butterflies link flowering plants across open meadows." },
  { from: "oak", to: "fungi", kind: "decomposition", explanation: "Fallen oak leaves and wood supply carbon to saprotrophic fungi." },
  { from: "oak", to: "earthworm", kind: "decomposition", explanation: "Earthworms shred and bury decaying autumn leaf litter." },
  { from: "fungi", to: "oak", kind: "decomposition", explanation: "Gradual nutrient mineralization makes minerals available for roots again." },
  { from: "earthworm", to: "grass", kind: "decomposition", explanation: "Earthworm castings and burrows enrich soil structure and root uptake." },
  { from: "oak", to: "songbird", kind: "habitat", explanation: "Canopy branches provide nesting shelter and lookout perches." },
  { from: "pondweed", to: "frog", kind: "habitat", explanation: "Aquatic reeds shelter frog eggs and developing tadpoles." },
];

export interface EcosystemEvent {
  id: string;
  code: string;
  title: string;
  summary: string;
  options: { id: string; label: string; outcome: string; best: boolean }[];
  scienceNote: string;
}

export const ECOSYSTEM_EVENTS: EcosystemEvent[] = [
  {
    id: "drought",
    code: "A",
    title: "Prolonged Drought",
    summary: "Rainfall drops sharply, drying upper soil and shrinking stream margins.",
    options: [
      { id: "shade-mulch", label: "Protect soil moisture with deep organic litter & diverse native roots", outcome: "Slows soil evaporation and helps moisture-adapted species persist until rains return.", best: true },
      { id: "clear-cover", label: "Clear surface litter & expose bare soil", outcome: "Bare soil heats rapidly and loses remaining water even faster, stressing plants and herbivores.", best: false },
    ],
    scienceNote: "Ecological responses depend on root depth, soil texture, and species drought tolerance—no single outcome hits every plant equally.",
  },
  {
    id: "rain",
    code: "B",
    title: "Heavy Rainfall & Flooding",
    summary: "Intense storms swell the stream and erode exposed slopes.",
    options: [
      { id: "riparian", label: "Maintain dense stream-bank reeds & woodland roots", outcome: "Living root webs anchor banks, slow runoff velocity, and filter suspended sediment.", best: true },
      { id: "strip-bank", label: "Remove bankside plants to speed drainage", outcome: "Unprotected soil washes rapidly into the stream, muddying aquatic habitats.", best: false },
    ],
    scienceNote: "Wetland vegetation acts as a natural sponge dampening flood peaks.",
  },
  {
    id: "pollinator-drop",
    code: "C",
    title: "Pollinator Decline",
    summary: "Pesticide drift and lost floral patches cut bee and butterfly activity.",
    options: [
      { id: "floral-corridor", label: "Restore continuous native wildflower strips & reduce disturbance", outcome: "Multi-season blooms rebuild forage and nesting sites supporting diverse pollinators.", best: true },
      { id: "mow-all", label: "Replace flowering meadow with uniform short lawn", outcome: "Eliminates nectar and pollen resources, deepening declines in insect-pollinated plants.", best: false },
    ],
    scienceNote: "Wind-pollinated grasses persist, yet ~90% of flowering plants benefit to varying degrees from animal pollination (FAO).",
  },
  {
    id: "invasive",
    code: "D",
    title: "Invasive Species Arrival",
    summary: "A fast-spreading non-native vine blankets shrubs and blocks light.",
    options: [
      { id: "monitor", label: "Early detection, targeted removal & replanting native shrubs", outcome: "Helps native biodiversity reclaim space before the invader monopolizes canopy light.", best: true },
      { id: "ignore", label: "Leave undisturbed indefinitely assuming balance fixes itself", outcome: "Unchecked invasives lacking local predators can crowd out native specialists for decades.", best: false },
    ],
    scienceNote: "Native food webs evolve alongside local species; rapid invasive introductions can disrupt multiple trophic links.",
  },
  {
    id: "habitat-loss",
    code: "E",
    title: "Habitat Fragmentation",
    summary: "A cleared strip splits the woodland into two isolated patches.",
    options: [
      { id: "corridor", label: "Connect patches with a planted native habitat corridor", outcome: "Wildlife, pollinators, and seeds move safely between fragments again, lifting genetic resilience.", best: true },
      { id: "isolate", label: "Fence off both patches with bare gravel between them", outcome: "Isolated small populations face greater risk from local weather or disease.", best: false },
    ],
    scienceNote: "Landscape connectivity is central to UN Decade on Ecosystem Restoration guidelines (FAO).",
  },
  {
    id: "predator-loss",
    code: "F",
    title: "Predator Removal",
    summary: "Top predators disappear from the valley.",
    options: [
      { id: "rebalance", label: "Assess herbivore browsing & restore suitable predator habitat", outcome: "Monitoring helps prevent unchecked browsing from thinning young trees and wildflowers.", best: true },
      { id: "celebrate", label: "Assume removing predators makes the ecosystem healthier", outcome: "Rising herbivore pressure can overgraze understory plants, shifting habitat for birds and pollinators.", best: false },
    ],
    scienceNote: "Trophic cascades vary widely across landscapes depending on alternate predators, disease, and weather.",
  },
];

export const ECOSYSTEM_ACHIEVEMENTS = [
  { id: "food-web-builder", title: "Food Web Builder", req: "Connect 4 valid relationships inside Food Web view." },
  { id: "pollinator-protector", title: "Pollinator Protector", req: "Complete the meadow pollination & seed-set mini-game." },
  { id: "soil-cycle-explorer", title: "Soil Cycle Explorer", req: "Run the full leaf decomposition time-lapse." },
  { id: "biodiversity-detective", title: "Biodiversity Detective", req: "Discover 6 or more organisms inside the diorama." },
  { id: "ecosystem-restorer", title: "Ecosystem Restorer", req: "Complete all 5 steps to bring the degraded forest back." },
  { id: "ecosystem-architect", title: "Ecosystem Architect", req: "Run the simulation with producers, consumers, predators & decomposers." },
];

export const MODE_META: {
  id: EcosystemModeId;
  index: string;
  label: string;
  shortLabel: string;
  mission: string;
  hint: string;
  topicId: string;
}[] = [
  {
    id: "intro",
    index: "01",
    label: "The Web of Life",
    shortLabel: "Intro",
    mission: "Watch an empty landscape awaken step by step into a connected living ecosystem.",
    hint: "Press 'Build Your Ecosystem' anytime to jump straight into the interactive diorama!",
    topicId: "forests",
  },
  {
    id: "sandbox",
    index: "02",
    label: "Build a Living World",
    shortLabel: "Diorama",
    mission: "Explore the temperate diorama, switch zoom levels, and place species respecting habitat rules.",
    hint: "Remember: aquatic reeds and frogs need stream water, pollinators need flowers, and predators need prey!",
    topicId: "ecological-succession",
  },
  {
    id: "foodweb",
    index: "03",
    label: "Food Web Builder",
    shortLabel: "Food Web",
    mission: "Link organisms to visualize feeding, pollination, decomposition, and habitat webs.",
    hint: "Energy flows one way (sun → producer → consumer) while matter/nutrients recycle through decomposers!",
    topicId: "nutrient-cycling",
  },
  {
    id: "pollination",
    index: "04",
    label: "The Flower Network",
    shortLabel: "Pollination",
    mission: "Guide bees, butterflies, and moths to suitable blossoms and trigger pollination & seed set.",
    hint: "Visiting a flower moves pollen—fertilization and fruit/seed formation are separate next steps!",
    topicId: "pollination",
  },
  {
    id: "decomposition",
    index: "05",
    label: "Cycle of Matter Lab",
    shortLabel: "Decompose",
    mission: "Drop a fallen leaf and drag the time-lapse through detritivores, fungal hyphae, and humus.",
    hint: "Dead material doesn't instantly turn into plant food—multi-step transformations gradually free minerals.",
    topicId: "decomposers",
  },
  {
    id: "simulate",
    index: "06",
    label: "Simulate & Events",
    shortLabel: "Simulate",
    mission: "Run the qualitative simulation through all 4 seasons and respond to shifting events.",
    hint: "Try stepping speed up to 2× or 4× and triggering a Drought or Predator Removal event!",
    topicId: "forests",
  },
  {
    id: "restore",
    index: "07",
    label: "Bring the Forest Back",
    shortLabel: "Restore",
    mission: "Restore a degraded valley step by step and inspect your Ecosystem Architect report.",
    hint: "Start by protecting bare soil and restoring native vegetation before expecting wildlife to return.",
    topicId: "habitat-restoration",
  },
];
