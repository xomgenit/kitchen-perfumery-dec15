import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Kitchen Perfumery: Sweet Iris, La Vie-Inspired (50.00g)
Original inspired-by blend, not the proprietary formula.
Weigh (0.01g scale); absolutes/accords 10% in DPG unless noted.
TOP: blackcurrant absolute 1.00g, pear accord 1.50g
HEART: iris butter 15% 0.80g, jasmine absolute 1.80g, orange blossom absolute 1.20g
BASE: praline accord 2.00g, vanilla absolute 2.20g, patchouli oil 0.50g, tonka absolute 1.00g
CARRIER: perfumer's alcohol 38.00g (total 50.00g)
1. Alcohol in a clean glass beaker.
2. Stir in base, then heart, then top; stir 1 min.
3. Funnel into a dark amber spray bottle; cap tight.
4. Macerate 3 weeks in the dark; shake gently daily in week 1.
5. Rest 48h, chill 2h, coffee-filter if cloudy, decant.
Patch test: dab inner elbow, wait 24h; don't use if itchy/red.
`;

// Gate guard: entry must stay within 1-800 UTF-8 characters.
if (entry.length < 1 || entry.length > 800) {
  throw new Error(`entry.txt would be ${entry.length} chars, outside 1-800`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf-8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
