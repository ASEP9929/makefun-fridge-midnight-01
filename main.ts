import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I opened the fridge at midnight for water and caught Tuesday's leftovers mid-gossip, going silent like coworkers when the boss walks in.";
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
