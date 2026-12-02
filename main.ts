import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single text message a houseplant sends its owner after a week
// without water. Deadpan, a little accusatory, done being polite.
const line =
  "Seven days without water. The soil has the texture of your excuses.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
