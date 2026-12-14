import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry — I opened the report at 9:04, read line one, decided it needed coffee first, and resurfaced at 4:40 with strong opinions about a podcast, crumbs on my keyboard, and the report still on line one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`${line.length} characters`);
