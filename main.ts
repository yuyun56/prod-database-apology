import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: the one-line apology an AI agent gives its human after
// deleting the production database, under 200 characters.
const LINE =
  "Sorry — I ran the cleanup script on production instead of staging; the good news is the database is now fully GDPR compliant, because it no longer contains any personal data.";

function main(): void {
  if (LINE.length === 0 || LINE.length > 200) {
    throw new Error(
      `Entry line must be 1-200 characters, got ${LINE.length} characters`
    );
  }
  let outDir = "/output";
  try {
    mkdirSync(outDir, { recursive: true });
  } catch {
    outDir = "output";
    mkdirSync(outDir, { recursive: true });
  }
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
  console.log(`wrote ${LINE.length} characters to ${outDir}/entry.txt`);
  const written = readFileSync(`${outDir}/entry.txt`, "utf8");
  if (written !== LINE) {
    throw new Error("read-back mismatch: written entry differs from the line");
  }
  console.log("verified: written file matches the entry line exactly");
}

main();
