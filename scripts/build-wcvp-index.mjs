/**
 * Builds a fast local SQLite index (`data/wcvp.sqlite`) from Royal Botanic Gardens, Kew's
 * official World Checklist of Vascular Plants (WCVP) files in `public/wcvp/`.
 *
 * Source Citation:
 *   The World Checklist of Vascular Plants (WCVP) Facilitated by the Royal Botanic Gardens, Kew.
 *   Published on the Internet; https://doi.org/10.34885/egs6-cp24 (Retrieved 04 Jun 2026).
 *   License: CC BY 3.0 Unported (https://creativecommons.org/licenses/by/3.0/).
 *
 * Uses Node.js built-in `node:sqlite` (zero external dependencies).
 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { DatabaseSync } from "node:sqlite";

const ROOT = process.cwd();
const NAMES_CSV = path.join(ROOT, "public", "wcvp", "wcvp_names.csv");
const DIST_CSV = path.join(ROOT, "public", "wcvp", "wcvp_distribution.csv");
const OUT_DIR = path.join(ROOT, "data");
const OUT_DB = path.join(OUT_DIR, "wcvp.sqlite");

async function main() {
  if (!fs.existsSync(NAMES_CSV)) {
    throw new Error(`Missing WCVP names CSV at ${NAMES_CSV}`);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  if (fs.existsSync(OUT_DB)) fs.unlinkSync(OUT_DB);

  const db = new DatabaseSync(OUT_DB);
  db.exec(`
    PRAGMA journal_mode = OFF;
    PRAGMA synchronous = OFF;
    PRAGMA temp_store = MEMORY;
    PRAGMA cache_size = -128000;

    CREATE TABLE wcvp_names (
      plant_name_id TEXT PRIMARY KEY,
      ipni_id TEXT,
      taxon_rank TEXT,
      taxon_status TEXT,
      family TEXT,
      genus TEXT,
      species TEXT,
      taxon_name TEXT,
      taxon_name_lc TEXT,
      taxon_authors TEXT,
      first_published TEXT,
      geographic_area TEXT,
      lifeform_description TEXT,
      climate_description TEXT,
      accepted_plant_name_id TEXT,
      powo_id TEXT
    );

    CREATE TABLE wcvp_distributions (
      plant_name_id TEXT,
      area TEXT,
      continent TEXT,
      introduced INTEGER,
      extinct INTEGER,
      location_doubtful INTEGER
    );
  `);

  const insertName = db.prepare(`
    INSERT OR REPLACE INTO wcvp_names (
      plant_name_id, ipni_id, taxon_rank, taxon_status, family, genus, species,
      taxon_name, taxon_name_lc, taxon_authors, first_published, geographic_area,
      lifeform_description, climate_description, accepted_plant_name_id, powo_id
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const t0 = Date.now();
  console.log("Indexing wcvp_names.csv...");

  const rlNames = readline.createInterface({
    input: fs.createReadStream(NAMES_CSV, { encoding: "utf8" }),
    crlfDelay: Infinity,
  });

  let isHeader = true;
  let idx = {};
  let nameCount = 0;
  let acceptedCount = 0;

  db.exec("BEGIN TRANSACTION;");
  for await (const line of rlNames) {
    if (!line) continue;
    if (isHeader) {
      isHeader = false;
      const cols = line.split("|");
      cols.forEach((c, i) => { idx[c] = i; });
      continue;
    }
    const f = line.split("|");
    const status = f[idx.taxon_status] || "";
    const taxonName = f[idx.taxon_name] || "";
    if (!taxonName) continue;

    insertName.run(
      f[idx.plant_name_id] || "",
      f[idx.ipni_id] || "",
      f[idx.taxon_rank] || "",
      status,
      f[idx.family] || "",
      f[idx.genus] || "",
      f[idx.species] || "",
      taxonName,
      taxonName.toLowerCase(),
      f[idx.taxon_authors] || "",
      f[idx.first_published] || "",
      f[idx.geographic_area] || "",
      f[idx.lifeform_description] || "",
      f[idx.climate_description] || "",
      f[idx.accepted_plant_name_id] || "",
      f[idx.powo_id] || ""
    );

    nameCount++;
    if (status === "Accepted") acceptedCount++;
    if (nameCount % 100000 === 0) {
      db.exec("COMMIT; BEGIN TRANSACTION;");
      console.log(`  ...${nameCount.toLocaleString()} names (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
    }
  }
  db.exec("COMMIT;");
  console.log(`Done names: ${nameCount.toLocaleString()} total (${acceptedCount.toLocaleString()} Accepted) in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

  // Index distributions (native + introduced countries/regions)
  let distCount = 0;
  if (fs.existsSync(DIST_CSV)) {
    const t1 = Date.now();
    console.log("Indexing wcvp_distribution.csv...");
    const insertDist = db.prepare(`
      INSERT INTO wcvp_distributions (
        plant_name_id, area, continent, introduced, extinct, location_doubtful
      ) VALUES (?, ?, ?, ?, ?, ?)
    `);

    const rlDist = readline.createInterface({
      input: fs.createReadStream(DIST_CSV, { encoding: "utf8" }),
      crlfDelay: Infinity,
    });
    let distHeader = true;
    let dIdx = {};
    db.exec("BEGIN TRANSACTION;");
    for await (const line of rlDist) {
      if (!line) continue;
      if (distHeader) {
        distHeader = false;
        line.split("|").forEach((c, i) => { dIdx[c] = i; });
        continue;
      }
      const f = line.split("|");
      const pid = f[dIdx.plant_name_id];
      const area = f[dIdx.area];
      if (!pid || !area) continue;
      insertDist.run(
        pid,
        area,
        f[dIdx.continent] || "",
        f[dIdx.introduced] === "1" ? 1 : 0,
        f[dIdx.extinct] === "1" ? 1 : 0,
        f[dIdx.location_doubtful] === "1" ? 1 : 0
      );
      distCount++;
      if (distCount % 250000 === 0) {
        db.exec("COMMIT; BEGIN TRANSACTION;");
        console.log(`  ...${distCount.toLocaleString()} distribution rows`);
      }
    }
    db.exec("COMMIT;");
    console.log(`Done distributions: ${distCount.toLocaleString()} rows in ${((Date.now() - t1) / 1000).toFixed(1)}s`);
  }

  console.log("Building lookup indexes...");
  const t2 = Date.now();
  db.exec(`
    CREATE INDEX idx_wcvp_taxon_lc ON wcvp_names(taxon_name_lc);
    CREATE INDEX idx_wcvp_genus ON wcvp_names(genus);
    CREATE INDEX idx_wcvp_family ON wcvp_names(family);
    CREATE INDEX idx_wcvp_dist_pid ON wcvp_distributions(plant_name_id);
  `);
  console.log(`Indexes built in ${((Date.now() - t2) / 1000).toFixed(1)}s`);

  const stats = fs.statSync(OUT_DB);
  console.log(`SUCCESS: ${OUT_DB} (${(stats.size / (1024 * 1024)).toFixed(1)} MB)`);
  db.close();
}

main().catch((err) => {
  console.error("WCVP build failed:", err);
  process.exit(1);
});
