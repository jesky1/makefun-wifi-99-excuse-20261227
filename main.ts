import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "At 99%, I retired your download undefeated; champions quit while they're ahead, and so do I.";

if (line !== line.trim() || line.length > 180 || line.includes('\n')) {
  throw new Error(`line must be one line of at most 180 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, line.trim() + '\n', 'utf8');
chmodSync(outFile, 0o644);
console.log(line);
