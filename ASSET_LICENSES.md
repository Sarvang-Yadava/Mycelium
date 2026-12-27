# MYCELIUM — Asset Provenance & License Registry

This file documents local media assets used inside MYCELIUM and their origin/licensing status.

## 1. Original In-Repo Scientific SVG Illustrations (100% Project-Authored)
- `src/components/science/*` — Reusable scientific arrow, particle, node, annotation, and playback primitives.
- `src/components/underground/RootWaterAbsorption.tsx` — Cellular root-hair to xylem cutaway illustration.
- `src/components/soil/SoilOrganismExplorer.tsx` — 7 soil organism cross-section illustrations.
- `src/components/soil/SoilComposition.tsx` — Soil-pore microstructure cutaway (sand, silt, clay, humus, water, air).
- `src/components/leaf/ChloroplastExplorer.tsx`, `LightReactionsGame.tsx`, `CalvinCycleGame.tsx` — Sculpted chloroplast cutaway, phospholipid bilayer, and Calvin cycle diagrams.
- `src/components/ecosystem/EcosystemGlyphs.tsx` — 16 temperate-ecosystem botanical & wildlife silhouettes.
- `src/components/survival/FourWorldsIntro.tsx`, `AdaptationLab.tsx` — Biome landscape silhouettes and botanical adaptation illustrations.
- `src/components/evolution/*` — Organic phylogenetic tree mural, Chapter 1 ancient freshwater charophyte pool, Chapter 2 Ordovician shoreline/cuticle/stoma/embryo, and Chapter 3 *Cooksonia* & xylem/phloem/lignin stem cutaway.
- `src/components/botanical/SpinningWhiteFlower.tsx` — Original pearlescent 8-petal botanical SVG recreation.

## 2. Project Local Assets (`public/images/`)
| File | Origin / Note | Usage |
| :--- | :--- | :--- |
| `hero-canopy.jpg` | Project-generated editorial photography (forest understory) | Cover hero backdrop |
| `hero-specimen.jpg` | Project-generated archival herbarium scan (fern sporophyte) | Prologue Plate 01 |
| `chapter-01-rhizosphere.jpg` | Project-generated macro rhizosphere cutaway | `01 · Underground` visual |
| `Palz - Plant 2.png` | User-supplied illustration (confirm redistribution license before public release) | `05 · Ecosystem` portal accent |
| `People of Brooklyn - Mountains 1.png` | User-supplied illustration (confirm redistribution license before public release) | `04 · Survival` header accent |
| `People of Brooklyn - Plant 3.png` | User-supplied illustration (confirm redistribution license before public release) | `00 · Prologue` divider accent |
| `indoor plants-amico.svg` + `units/amico-*.svg` | User-supplied Storyset/Freepik SVG decomposed & recolored into single botanical units (requires Storyset/Freepik attribution if published publicly) | Prologue, Botanical Atlas Pathways, Footer cat |
| `potted plants-bro.svg` + `units/bro-*.svg` | User-supplied Storyset/Freepik SVG decomposed & recolored into single botanical units (requires Storyset/Freepik attribution if published publicly) | Prologue, Underground, Leaves, Survival stamps |

## 3. External Scientific References (Linked, Not Embedded)
All scientific dates, fossil genera, and evolutionary descriptions cite established public institutions in `src/content/sources.ts` (University of Cambridge Botanic Garden, OpenStax Biology 2e, British Geological Survey, University of Wisconsin / Carol Lee, Kew Science, GBIF, USDA NRCS, FAO, Pollinator Partnership).
