import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const roast = 'Those copy-pasted handlers are so alike, the bug only had to apply for one job to get hired everywhere.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), roast);
console.log(roast.length);
