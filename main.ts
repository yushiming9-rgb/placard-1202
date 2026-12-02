import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

// One line, at most 280 characters, written to the output dir.
const ENTRY =
  "Wireless earbuds, circa 2026: a matched pair of self-domesticated nomads kept in a shrine the size of a walnut, whose civilization ended each night at low battery and, briefly, began again at dawn.";

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log('entry.txt written:', ENTRY.length, 'chars');
