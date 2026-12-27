import fs from "node:fs";
import path from "node:path";
import { createClient, type Client } from "@libsql/client";
import { DatabaseSync } from "node:sqlite";
import { escapeSqlLike } from "@/lib/security";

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

export interface WcvpStats {
  available: boolean;
  backend: "turso" | "local-sqlite" | "none";
  totalNames: number;
  acceptedNames: number;
  distributions: number;
  version: string;
  doi: string;
  license: string;
}

const DB_PATH = path.join(process.cwd(), "data", "wcvp.sqlite");
let cachedLocalDb: DatabaseSync | null = null;
let localUnavailable = false;
let cachedTurso: Client | null = null;

function getTursoClient(): Client | null {
  const url = process.env.TURSO_DATABASE_URL?.trim();
  const authToken = process.env.TURSO_AUTH_TOKEN?.trim();
  if (!url || !authToken) return null;
  if (cachedTurso) return cachedTurso;
  try {
    cachedTurso = createClient({ url, authToken });
    return cachedTurso;
  } catch {
    return null;
  }
}

function getLocalDb(): DatabaseSync | null {
  if (localUnavailable) return null;
  if (cachedLocalDb) return cachedLocalDb;
  try {
    if (!fs.existsSync(DB_PATH)) {
      localUnavailable = true;
      return null;
    }
    cachedLocalDb = new DatabaseSync(DB_PATH, { readOnly: true });
    return cachedLocalDb;
  } catch {
    localUnavailable = true;
    return null;
  }
}

export function isWcvpAvailable(): boolean {
  return getTursoClient() !== null || getLocalDb() !== null;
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

function toStr(v: unknown): string {
  return v === null || v === undefined ? "" : String(v);
}

function rowToRecord(
  row: RawRow,
  acceptedName: string | undefined,
  nativeAreas: string[],
  introducedAreas: string[]
): WcvpTaxonRecord {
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

function mapTursoRow(r: Record<string, unknown>): RawRow {
  return {
    plant_name_id: toStr(r.plant_name_id),
    ipni_id: toStr(r.ipni_id),
    taxon_rank: toStr(r.taxon_rank),
    taxon_status: toStr(r.taxon_status),
    family: toStr(r.family),
    genus: toStr(r.genus),
    species: toStr(r.species),
    taxon_name: toStr(r.taxon_name),
    taxon_authors: toStr(r.taxon_authors),
    first_published: toStr(r.first_published),
    geographic_area: toStr(r.geographic_area),
    lifeform_description: toStr(r.lifeform_description),
    climate_description: toStr(r.climate_description),
    accepted_plant_name_id: toStr(r.accepted_plant_name_id),
    powo_id: toStr(r.powo_id),
  };
}

function hydrateLocalRow(db: DatabaseSync, row: RawRow): WcvpTaxonRecord {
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
  return rowToRecord(row, acceptedName, nativeAreas, introducedAreas);
}

async function hydrateTursoRow(client: Client, row: RawRow): Promise<WcvpTaxonRecord> {
  let acceptedName: string | undefined;
  let distTargetId = row.plant_name_id;
  if (row.taxon_status !== "Accepted" && row.accepted_plant_name_id) {
    const accRes = await client.execute({
      sql: "SELECT taxon_name FROM wcvp_names WHERE plant_name_id = ? LIMIT 1",
      args: [row.accepted_plant_name_id],
    });
    const nameVal = accRes.rows[0]?.taxon_name;
    if (nameVal) acceptedName = String(nameVal);
    distTargetId = row.accepted_plant_name_id;
  }

  const distRes = await client.execute({
    sql: "SELECT area, introduced FROM wcvp_distributions WHERE plant_name_id = ? LIMIT 28",
    args: [distTargetId],
  });

  const nativeAreas: string[] = [];
  const introducedAreas: string[] = [];
  for (const d of distRes.rows) {
    const area = toStr(d.area);
    if (!area) continue;
    if (Number(d.introduced) === 1) introducedAreas.push(area);
    else nativeAreas.push(area);
  }
  return rowToRecord(row, acceptedName, nativeAreas, introducedAreas);
}

export async function getWcvpStats(): Promise<WcvpStats> {
  const base = {
    version: "2026-06-04",
    doi: "https://doi.org/10.34885/egs6-cp24",
    license: "CC BY 3.0 Unported (Royal Botanic Gardens, Kew)",
  };

  // Prefer Turso cloud DB when configured (production / Vercel ready!)
  const turso = getTursoClient();
  if (turso) {
    try {
      // Fast O(1) indexed ping — avoids scanning 3.4M rows on every status call
      const ping = await turso.execute("SELECT plant_name_id FROM wcvp_names LIMIT 1");
      if (ping.rows.length > 0) {
        return {
          available: true,
          backend: "turso",
          totalNames: 1448984,
          acceptedNames: 434691,
          distributions: 1994029,
          ...base,
        };
      }
    } catch {
      // Fall through cleanly to local SQLite if Turso is empty or unreachable
    }
  }

  const local = getLocalDb();
  if (local) {
    try {
      const total = (local.prepare("SELECT COUNT(*) AS c FROM wcvp_names").get() as { c: number }).c;
      const accepted = (
        local.prepare("SELECT COUNT(*) AS c FROM wcvp_names WHERE taxon_status = 'Accepted'").get() as {
          c: number;
        }
      ).c;
      const dist = (local.prepare("SELECT COUNT(*) AS c FROM wcvp_distributions").get() as { c: number }).c;
      return {
        available: true,
        backend: "local-sqlite",
        totalNames: total,
        acceptedNames: accepted,
        distributions: dist,
        ...base,
      };
    } catch {
      // fall through
    }
  }

  return {
    available: false,
    backend: "none",
    totalNames: 0,
    acceptedNames: 0,
    distributions: 0,
    ...base,
  };
}

/** Exact or prefix taxonomic lookup across 1.45M WCVP records (Turso first, local SQLite fallback) */
export async function lookupWcvpTaxa(query: string, limit = 3): Promise<WcvpTaxonRecord[]> {
  const q = query.trim().toLowerCase();
  if (q.length < 3) return [];

  const turso = getTursoClient();
  if (turso) {
    try {
      const exact = await turso.execute({
        sql: `SELECT * FROM wcvp_names
              WHERE taxon_name_lc = ?
              ORDER BY CASE WHEN taxon_status = 'Accepted' THEN 0 ELSE 1 END
              LIMIT ?`,
        args: [q, limit],
      });
      if (exact.rows.length > 0) {
        return await Promise.all(
          exact.rows.map((r) => hydrateTursoRow(turso, mapTursoRow(r as unknown as Record<string, unknown>)))
        );
      }

      const pref = await turso.execute({
        sql: `SELECT * FROM wcvp_names
              WHERE taxon_name_lc LIKE ? ESCAPE '\\'
              AND taxon_status = 'Accepted'
              ORDER BY length(taxon_name) ASC
              LIMIT ?`,
        args: [`${escapeSqlLike(q)}%`, limit],
      });
      if (pref.rows.length > 0) {
        return await Promise.all(
          pref.rows.map((r) => hydrateTursoRow(turso, mapTursoRow(r as unknown as Record<string, unknown>)))
        );
      }
      return [];
    } catch {
      // Gracefully fall back to local SQLite if Turso times out or isn't populated yet
    }
  }

  const db = getLocalDb();
  if (!db) return [];

  const exact = db
    .prepare(
      `SELECT * FROM wcvp_names
       WHERE taxon_name_lc = ?
       ORDER BY CASE WHEN taxon_status = 'Accepted' THEN 0 ELSE 1 END
       LIMIT ?`
    )
    .all(q, limit) as unknown as RawRow[];

  if (exact.length > 0) {
    return exact.map((r) => hydrateLocalRow(db, r));
  }

  const pref = db
    .prepare(
      `SELECT * FROM wcvp_names
       WHERE taxon_name_lc LIKE ? ESCAPE '\\'
       AND taxon_status = 'Accepted'
       ORDER BY length(taxon_name) ASC
       LIMIT ?`
    )
    .all(`${escapeSqlLike(q)}%`, limit) as unknown as RawRow[];

  return pref.map((r) => hydrateLocalRow(db, r));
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
 * Automatically extract candidate binomial names or genera from a question
 * and verify them against Turso Cloud WCVP (or local SQLite offline).
 */
export async function extractAndLookupWcvpFromQuestion(
  question: string
): Promise<WcvpTaxonRecord[]> {
  const turso = getTursoClient();
  const db = getLocalDb();
  if (!turso && !db) return [];

  const tokens = question
    .replace(/[^a-zA-Z\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 4);

  const results: WcvpTaxonRecord[] = [];
  const seen = new Set<string>();

  // 1) Adjacent binomials first (highest precision)
  for (let i = 0; i < tokens.length - 1; i++) {
    const g = tokens[i].toLowerCase();
    const sp = tokens[i + 1].toLowerCase();
    if (STOP_GENUS.has(g) || STOP_GENUS.has(sp)) continue;
    const hits = await lookupWcvpTaxa(`${g} ${sp}`, 2);
    for (const h of hits) {
      if (!seen.has(h.plantNameId)) {
        seen.add(h.plantNameId);
        results.push(h);
      }
    }
    if (results.length >= 3) return results;
  }

  // 2) Notable single genera (exact Genus rank match)
  for (const raw of tokens) {
    const w = raw.toLowerCase();
    if (STOP_GENUS.has(w) || w.length < 5) continue;
    const cap = w.charAt(0).toUpperCase() + w.slice(1);

    if (turso) {
      try {
        const res = await turso.execute({
          sql: `SELECT * FROM wcvp_names
                WHERE genus = ? AND taxon_rank = 'Genus' AND taxon_status = 'Accepted'
                LIMIT 1`,
          args: [cap],
        });
        const first = res.rows[0];
        if (first) {
          const rec = await hydrateTursoRow(
            turso,
            mapTursoRow(first as unknown as Record<string, unknown>)
          );
          if (!seen.has(rec.plantNameId)) {
            seen.add(rec.plantNameId);
            results.push(rec);
          }
        }
        if (results.length >= 2) break;
        continue;
      } catch {
        // fall through to local SQLite
      }
    }

    if (db) {
      const genusHit = db
        .prepare(
          `SELECT * FROM wcvp_names
           WHERE genus = ? AND taxon_rank = 'Genus' AND taxon_status = 'Accepted'
           LIMIT 1`
        )
        .get(cap) as unknown as RawRow | undefined;

      if (genusHit && !seen.has(genusHit.plant_name_id)) {
        seen.add(genusHit.plant_name_id);
        results.push(hydrateLocalRow(db, genusHit));
      }
    }
    if (results.length >= 2) break;
  }

  return results;
}
