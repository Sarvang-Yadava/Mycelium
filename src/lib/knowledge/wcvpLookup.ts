import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export interface WcvpTaxonRecord {
  plantNameId: string;
  ipniId: string;
  taxonRank: string;
  taxonStatus: string;
  family: string;
  genus: string;
  species: string;
  taxonName: string;
  taxonAuthors: string;
  firstPublished: string;
  geographicArea: string;
  lifeformDescription: string;
  climateDescription: string;
  acceptedPlantNameId: string;
  acceptedName?: string;
  powoId: string;
  powoUrl: string;
  nativeAreas: string[];
  introducedAreas: string[];
}

const DB_PATH = path.join(process.cwd(), "data", "wcvp.sqlite");
let cachedDb: DatabaseSync | null = null;
let dbUnavailable = false;

function getDb(): DatabaseSync | null {
  if (dbUnavailable) return null;
  if (cachedDb) return cachedDb;
  try {
    if (!fs.existsSync(DB_PATH)) {
      dbUnavailable = true;
      return null;
    }
    cachedDb = new DatabaseSync(DB_PATH, { readOnly: true });
    return cachedDb;
  } catch {
    dbUnavailable = true;
    return null;
  }
}

export function isWcvpAvailable(): boolean {
  return getDb() !== null;
}

export function getWcvpStats(): {
  available: boolean;
  totalNames: number;
  acceptedNames: number;
  distributions: number;
  version: string;
  doi: string;
  license: string;
} {
  const db = getDb();
  if (!db) {
    return {
      available: false,
      totalNames: 0,
      acceptedNames: 0,
      distributions: 0,
      version: "2026-06-04",
      doi: "https://doi.org/10.34885/egs6-cp24",
      license: "CC BY 3.0 Unported",
    };
  }

  try {
    const total = (db.prepare("SELECT COUNT(*) AS c FROM wcvp_names").get() as { c: number }).c;
    const accepted = (
      db.prepare("SELECT COUNT(*) AS c FROM wcvp_names WHERE taxon_status = 'Accepted'").get() as {
        c: number;
      }
    ).c;
    const dist = (db.prepare("SELECT COUNT(*) AS c FROM wcvp_distributions").get() as { c: number }).c;
    return {
      available: true,
      totalNames: total,
      acceptedNames: accepted,
      distributions: dist,
      version: "2026-06-04",
      doi: "https://doi.org/10.34885/egs6-cp24",
      license: "CC BY 3.0 Unported (Royal Botanic Gardens, Kew)",
    };
  } catch {
    return {
      available: false,
      totalNames: 0,
      acceptedNames: 0,
      distributions: 0,
      version: "2026-06-04",
      doi: "https://doi.org/10.34885/egs6-cp24",
      license: "CC BY 3.0 Unported",
    };
  }
}

interface RawRow {
  plant_name_id: string;
  ipni_id: string;
  taxon_rank: string;
  taxon_status: string;
  family: string;
  genus: string;
  species: string;
  taxon_name: string;
  taxon_authors: string;
  first_published: string;
  geographic_area: string;
  lifeform_description: string;
  climate_description: string;
  accepted_plant_name_id: string;
  powo_id: string;
}

function hydrateRow(db: DatabaseSync, row: RawRow): WcvpTaxonRecord {
  let acceptedName: string | undefined;
  let distTargetId = row.plant_name_id;
  if (row.taxon_status !== "Accepted" && row.accepted_plant_name_id) {
    const acc = db
      .prepare("SELECT taxon_name FROM wcvp_names WHERE plant_name_id = ? LIMIT 1")
      .get(row.accepted_plant_name_id) as { taxon_name?: string } | undefined;
    acceptedName = acc?.taxon_name;
    distTargetId = row.accepted_plant_name_id;
  }

  const distRows = db
    .prepare("SELECT area, introduced FROM wcvp_distributions WHERE plant_name_id = ? LIMIT 28")
    .all(distTargetId) as Array<{ area: string; introduced: number }>;

  const nativeAreas: string[] = [];
  const introducedAreas: string[] = [];
  for (const d of distRows) {
    if (d.introduced === 1) introducedAreas.push(d.area);
    else nativeAreas.push(d.area);
  }

  const powoUrl = row.powo_id
    ? `https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:${row.powo_id}`
    : row.ipni_id
      ? `https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:${row.ipni_id}`
      : "https://powo.science.kew.org/";

  return {
    plantNameId: row.plant_name_id,
    ipniId: row.ipni_id,
    taxonRank: row.taxon_rank,
    taxonStatus: row.taxon_status,
    family: row.family,
    genus: row.genus,
    species: row.species,
    taxonName: row.taxon_name,
    taxonAuthors: row.taxon_authors,
    firstPublished: row.first_published,
    geographicArea: row.geographic_area,
    lifeformDescription: row.lifeform_description,
    climateDescription: row.climate_description,
    acceptedPlantNameId: row.accepted_plant_name_id,
    acceptedName,
    powoId: row.powo_id,
    powoUrl,
    nativeAreas: nativeAreas.slice(0, 12),
    introducedAreas: introducedAreas.slice(0, 8),
  };
}

/** Exact or prefix taxonomic lookup across all 1.45M WCVP records in ~1ms */
export function lookupWcvpTaxa(query: string, limit = 3): WcvpTaxonRecord[] {
  const db = getDb();
  if (!db) return [];
  const q = query.trim().toLowerCase();
  if (q.length < 3) return [];

  const exact = db
    .prepare(
      `SELECT * FROM wcvp_names
       WHERE taxon_name_lc = ?
       ORDER BY CASE WHEN taxon_status = 'Accepted' THEN 0 ELSE 1 END
       LIMIT ?`
    )
    .all(q, limit) as unknown as RawRow[];

  if (exact.length > 0) {
    return exact.map((r) => hydrateRow(db, r));
  }

  const pref = db
    .prepare(
      `SELECT * FROM wcvp_names
       WHERE taxon_name_lc LIKE ?
       AND taxon_status = 'Accepted'
       ORDER BY length(taxon_name) ASC
       LIMIT ?`
    )
    .all(`${q}%`, limit) as unknown as RawRow[];

  return pref.map((r) => hydrateRow(db, r));
}

const STOP_GENUS = new Set([
  "what", "does", "have", "that", "this", "from", "with", "into", "about",
  "they", "them", "when", "where", "which", "your", "plant", "plants",
  "root", "roots", "leaf", "leaves", "stem", "seed", "seeds", "flower",
  "flowers", "soil", "soils", "water", "light", "tree", "trees", "fern",
  "ferns", "moss", "mosses", "spore", "spores", "pollen", "xylem", "phloem",
  "double", "difference", "between", "work", "works", "grow", "grows",
  "photosynthesis", "chlorophyll", "chloroplast", "mycorrhiza", "mycorrhizae",
  "gymnosperm", "gymnosperms", "angiosperm", "angiosperms", "mangrove",
  "mangroves", "microspore", "fertilisation", "fertilization", "adaptation",
  "adaptations", "specialized", "specialised", "species", "family", "genus",
  "explain", "describe", "tell", "native", "range", "distribution", "habitat",
  "accepted", "name", "scientific", "taxonomy", "status", "check", "find",
  "list", "show", "safe", "wild", "mushroom", "medicine", "carburetor",
  "martian", "lichen", "pathway", "chloroplast", "transcriptomic",
]);

/**
 * Automatically extract candidate binomial names (e.g. "Quercus robur",
 * "Pinus longaeva") or genus names (e.g. "Rhizophora", "Ginkgo") from a
 * natural-language question and fetch verified WCVP records in ~1-3ms.
 */
export function extractAndLookupWcvpFromQuestion(question: string): WcvpTaxonRecord[] {
  const db = getDb();
  if (!db) return [];

  const tokens = question
    .replace(/[^a-zA-Z\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 4);

  const results: WcvpTaxonRecord[] = [];
  const seen = new Set<string>();

  // 1) Try adjacent binomials first (highest precision: "genus species")
  for (let i = 0; i < tokens.length - 1; i++) {
    const g = tokens[i].toLowerCase();
    const sp = tokens[i + 1].toLowerCase();
    if (STOP_GENUS.has(g) || STOP_GENUS.has(sp)) continue;
    const candidate = `${g} ${sp}`;
    const hits = lookupWcvpTaxa(candidate, 2);
    for (const h of hits) {
      if (!seen.has(h.plantNameId)) {
        seen.add(h.plantNameId);
        results.push(h);
      }
    }
    if (results.length >= 3) return results;
  }

  // 2) Try notable single genera (only when matching exact Genus rank in WCVP)
  for (const raw of tokens) {
    const w = raw.toLowerCase();
    if (STOP_GENUS.has(w) || w.length < 5) continue;
    const cap = w.charAt(0).toUpperCase() + w.slice(1);
    const genusHit = db
      .prepare(
        `SELECT * FROM wcvp_names
         WHERE genus = ? AND taxon_rank = 'Genus' AND taxon_status = 'Accepted'
         LIMIT 1`
      )
      .get(cap) as unknown as RawRow | undefined;

    if (genusHit && !seen.has(genusHit.plant_name_id)) {
      seen.add(genusHit.plant_name_id);
      results.push(hydrateRow(db, genusHit));
    }
    if (results.length >= 2) break;
  }

  return results;
}
