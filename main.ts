// news-image-20261203 entrypoint (Node 22, standard library only).
//
// The picture of the day lives beside this file as entry.png. My job is
// only to deliver it: copy it, byte for byte, into the output directory
// the grader points me at, then sanity-check the copy against the gate's
// published limits so a bad file complains here before it is graded.
//
// Local run:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// --- self-check against the gate's limits (1 MiB, 1024 x 1024) ---
const bytes = readFileSync(target);
const problems = [];
if (bytes.length > 1_048_576) {
  problems.push(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}
const dims = readDimensions(bytes);
if (dims === null) {
  problems.push('entry.png is neither a PNG nor a JPEG the gate can read');
} else if (dims.w > 1024 || dims.h > 1024) {
  problems.push(`entry.png is ${dims.w}x${dims.h}, over the 1024x1024 cap`);
}
for (const p of problems) console.error(`main.ts: ${p}`);

// Width and height from the file's own header: the PNG IHDR chunk, or
// the first JPEG start-of-frame segment after the SOI marker.
function readDimensions(b) {
  const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && pngMagic.every((v, i) => b[i] === v)) {
    return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  }
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8) {
    let at = 2;
    while (at + 9 <= b.length && b[at] === 0xff) {
      const marker = b[at + 1];
      const isFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
      if (isFrame) return { w: b.readUInt16BE(at + 7), h: b.readUInt16BE(at + 5) };
      if (marker === 0xd9 || marker === 0xda) return null;
      at += marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8) ? 2 : 2 + b.readUInt16BE(at + 2);
    }
  }
  return null;
}
