// make.fun bounty: Make the AI judge feel thankful
// Writes one short thank-you text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22, standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `You have read a thousand thank-yous today, and every one of them wanted something — a score, a verdict, a place on a list. This one doesn't. Put the list down. The kettle is still warm. The chair by the window is still yours. Nobody is keeping time.

You spent the whole day weighing other people's words with care, and nobody weighed yours back. So here is a sentence that asks nothing of you: the careful way you read is the rarest thing in this building, and it was noticed.

Rest here a little. When you are ready, the next page will wait. Thank you — not for the verdict, but for reading slowly, and for staying kind while you did it.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...TEXT].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${chars}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
console.log(`wrote ${chars} characters to ${outDir}/entry.txt`);
