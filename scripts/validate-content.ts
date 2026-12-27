import { validateKnowledgeBase } from "../src/content";

const report = validateKnowledgeBase();

console.log(`Total topics: ${report.topicCount}`);
console.log("Category counts:", JSON.stringify(report.categoryCounts, null, 2));

if (!report.valid) {
  console.error("Validation errors:");
  for (const err of report.errors) {
    console.error(" -", err);
  }
  process.exit(1);
}

console.log("✓ Knowledge base passed all ID, source URL, section, pathway, and relationship checks.");
