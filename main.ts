import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "My robot vacuum put me on a performance improvement plan: 'Excellent crumb production, weak follow-through' — and the fridge was cc'd.";

if (entry.includes("\n") || entry.length < 1 || entry.length > 240) {
  throw new Error(`entry must be one line of 1-240 characters, got ${entry.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
