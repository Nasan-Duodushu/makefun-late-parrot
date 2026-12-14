// The Parrot Doorbell — a late excuse with no traffic and no dog.
// The comedy is the neighbour's bird having better timing than the narrator.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — my neighbour's parrot learned the doorbell, and I spent twenty minutes answering a bird with excellent timing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (excuse.length > 160) throw new Error(`excuse is ${excuse.length} chars, gate is 160`);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(`wrote ${excuse.length} chars to entry.txt`);
