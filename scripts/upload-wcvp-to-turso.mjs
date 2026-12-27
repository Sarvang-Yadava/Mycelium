/**
 * Uploads Kew's official local WCVP SQLite database (`data/wcvp.sqlite`)
 * into a Turso (libSQL) cloud database in fast batched transactions.
 *
 * Usage (requires TURSO_DATABASE_URL and TURSO_AUTH_TOKEN in .env.local):
 *   node scripts/upload-wcvp-to-turso.mjs
 *
 * Optional flags:
 *   --accepted-only   Upload only Accepted taxa + their distributions (smaller & faster: ~434K rows)
 */
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@libsql/client";
import { DatabaseSync } from "node:sqlite";

// Minimal .env.local loader (zero extra dependencies)
const envPath = path.join(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
  }
}

const TURSO_URL = process.env.TURSO_DATABASE_URL?.trim();
const TURSO_TOKEN = process.env.TURSO_AUTH_TOKEN?.trim();
const ACCEPTED_ONLY = process.argv.includes("--accepted-only");
const LOCAL_DB = path.join(process.cwd(), "data", "wcvp.sqlite");

if (!TURSO_URL || !TURSO_TOKEN) {
  console.error("Missing TURSO_DATABASE_URL or TURSO_AUTH_TOKEN in .env.local.");
  process.exit(1);
}
if (!fs.existsSync(LOCAL_DB)) {
  console.error(`Missing ${LOCAL_DB}. Run: node scripts/build-wcvp-index.mjs first.`);
  process.exit(1);
}

const local = new DatabaseSync(LOCAL_DB, { readOnly: true });
const turso = createClient({ url: TURSO_URL, authToken: TURSO_TOKEN });

const BATCH_SIZE = 500;

async function main() {
  console.log(`Target Turso DB: ${TURSO_URL}`);
  console.log(`Mode: ${ACCEPTED_ONLY ? "Accepted taxa only (~434K)" : "All taxa (~1.45M names + synonyms)"}`);

  // Create tables matching wcvpLookup.ts schema
  await turso.executeMultiple(`
    CREATE TABLE IF NOT EXISTS wcvp_names (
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
    CREATE TABLE IF NOT EXISTS wcvp_distributions (
      plant_name_id TEXT,
      area TEXT,
      continent TEXT,
      introduced INTEGER,
      extinct INTEGER,
      location_doubtful INTEGER
    );
  `);

  const countSql = ACCEPTED_ONLY
    ? "SELECT COUNT(*) AS c FROM wcvp_names WHERE taxon_status = 'Accepted'"
    : "SELECT COUNT(*) AS c FROM wcvp_names";
  const totalNames = Number(local.prepare(countSql).get().c);
  console.log(`Uploading ${totalNames.toLocaleString()} wcvp_names rows...`);

  const selectNames = local.prepare(
    ACCEPTED_ONLY
      ? "SELECT * FROM wcvp_names WHERE taxon_status = 'Accepted'"
      : "SELECT * FROM wcvp_names"
  );

  const t0 = Date.now();
  let batch = [];
  let uploaded = 0;

  for (const row of selectNames.iterate()) {
    batch.push({
      sql: `INSERT OR REPLACE INTO wcvp_names (
        plant_name_id, ipni_id, taxon_rank, taxon_status, family, genus, species,
        taxon_name, taxon_name_lc, taxon_authors, first_published, geographic_area,
        lifeform_description, climate_description, accepted_plant_name_id, powo_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        row.plant_name_id, row.ipni_id, row.taxon_rank, row.taxon_status,
        row.family, row.genus, row.species, row.taxon_name, row.taxon_name_lc,
        row.taxon_authors, row.first_published, row.geographic_area,
        row.lifeform_description, row.climate_description,
        row.accepted_plant_name_id, row.powo_id,
      ],
    });
    if (batch.length >= BATCH_SIZE) {
      await turso.batch(batch, "write");
      uploaded += batch.length;
      batch = [];
      if (uploaded % 25000 === 0) {
        console.log(`  names: ${uploaded.toLocaleString()} / ${totalNames.toLocaleString()} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
      }
    }
  }
  if (batch.length > 0) {
    await turso.batch(batch, "write");
    uploaded += batch.length;
  }
  console.log(`Uploaded ${uploaded.toLocaleString()} names in ${((Date.now() - t0) / 1000).toFixed(1)}s.`);

  console.log("Uploading wcvp_distributions rows...");
  const t1 = Date.now();
  const selectDist = local.prepare("SELECT * FROM wcvp_distributions");
  let distBatch = [];
  let distUploaded = 0;

  for (const d of selectDist.iterate()) {
    distBatch.push({
      sql: `INSERT INTO wcvp_distributions (
        plant_name_id, area, continent, introduced, extinct, location_doubtful
      ) VALUES (?, ?, ?, ?, ?, ?)`,
      args: [d.plant_name_id, d.area, d.continent, d.introduced, d.extinct, d.location_doubtful],
    });
    if (distBatch.length >= BATCH_SIZE) {
      await turso.batch(distBatch, "write");
      distUploaded += distBatch.length;
      distBatch = [];
      if (distUploaded % 50000 === 0) {
        console.log(`  distributions: ${distUploaded.toLocaleString()} (${((Date.now() - t1) / 1000).toFixed(1)}s)`);
      }
    }
  }
  if (distBatch.length > 0) {
    await turso.batch(distBatch, "write");
    distUploaded += distBatch.length;
  }
  console.log(`Uploaded ${distUploaded.toLocaleString()} distributions in ${((Date.now() - t1) / 1000).toFixed(1)}s.`);

  console.log("Building Turso lookup indexes...");
  await turso.executeMultiple(`
    CREATE INDEX IF NOT EXISTS idx_wcvp_taxon_lc ON wcvp_names(taxon_name_lc);
    CREATE INDEX IF NOT EXISTS idx_wcvp_genus ON wcvp_names(genus);
    CREATE INDEX IF NOT EXISTS idx_wcvp_family ON wcvp_names(family);
    CREATE INDEX IF NOT EXISTS idx_wcvp_dist_pid ON wcvp_distributions(plant_name_id);
  `);
  console.log("SUCCESS: Turso WCVP cloud database is live and indexed!");
  local.close();
}

main().catch((err) => {
  console.error("Turso upload failed:", err);
  process.exit(1);
});
