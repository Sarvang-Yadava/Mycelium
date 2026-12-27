export const MYCO_MESSAGES = {
  arrival:
    "Hi! I'm Myco. I live beneath the surface. Tap any root node on the left — or pat me for a fungal fact!",
  patFacts: [
    "Ooh, gentle! Fun fact: my cell walls are built from chitin — the same polymer found in insect exoskeletons, not plant cellulose.",
    "Arbuscular mycorrhizal fungi secrete glomalin, a sticky glycoprotein that helps glue soil minerals into erosion-resistant aggregates (USDA ARS).",
    "Most of my body is invisible! What people call a mushroom is just a temporary fruiting cap; the living mycelium weaves through soil for seasons.",
    "Fossils from the Rhynie chert show fungi partnering with early rootless land plants over 400 million years ago.",
    "Saprotrophic fungi break down tough lignin and cellulose outside our cells using secreted enzymes, returning nutrients to plants.",
  ],
  shocked: "Don't eat me!! I'm a botanical guide, not a forest snack!",
  soilIdle:
    "Soil isn't just dirt! Click 'Reveal the soil profile' below to watch layers settle, roots branch, and wind test the topsoil.",
  soilForming:
    "Watch carefully — sand, silt, and humus settle under gravity at slightly different speeds to build distinct soil horizons.",
  soilWind:
    "Feel that breeze? Without vegetation cover, wind detaches dry loose topsoil first — deeper subsoil stays much more stable!",
  soilReady:
    "The profile is ready! Click any soil horizon (O, A, E, B, C, or R) to inspect what lives inside.",
  completed:
    "You mapped all ten underground structures! Every forest stands on these layered relationships.",
  hintMore: (remaining: number) =>
    remaining === 1
      ? "One underground node left glowing in the soil. Follow the faint hyphae!"
      : `${remaining} underground nodes still waiting to be inspected.`,
};
