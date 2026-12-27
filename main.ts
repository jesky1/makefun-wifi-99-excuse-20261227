import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "At 99%, I retired your download undefeated; champions quit while they're ahead, and so do I.";

if (line.length > 180 || line.includes('\n')) {
  throw new Error(`line must be one line of at most 180 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
