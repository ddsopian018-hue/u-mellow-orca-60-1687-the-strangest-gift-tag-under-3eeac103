import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The hinge: a gift tag that confesses instead of celebrates — the vase is
   the gift, the count (23 pieces) is the evidence, and the missing 24th
   piece turning up in the turkey lands the story in the final word. */
const line =
  "To Mom, from Ben: I glued your vase. 23 pieces. The 24th is in the turkey.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
