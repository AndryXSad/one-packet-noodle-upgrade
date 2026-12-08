// One Packet, One Genius Upgrade — make.fun entry.
// Writes one vivid sentence naming the single best real-world upgrade
// that turns a packet of instant noodles into a restaurant-grade bowl.
// Deterministic: no network, no secrets, no files read outside this repo.
// Output goes to MAKEFUN_OUTPUT_DIR when set, else /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Swirl a spoonful of smoky black-garlic oil through the broth until inky ribbons bloom, bitter and scorched-sweet, and the packet noodles taste like a ramen shop at midnight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
