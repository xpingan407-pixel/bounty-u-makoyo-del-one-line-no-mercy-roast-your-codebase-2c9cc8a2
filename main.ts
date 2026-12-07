import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const roast = 'Copy-pasted handlers and a 900-line main file: your bugs get a chorus and a feature-length film.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), roast);
console.log(roast.length);
