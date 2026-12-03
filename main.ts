// main.ts — news-image-20261203 entry (Node 22, standard library only).
//
// The entry is the front page this repository ships as entry.png: a real
// browser screenshot of design.html, drawn from 43 stories that happened or
// were first reported on Thursday 3 December 2026. This program does one
// thing: it checks that picture against the gate's limits and copies it to
// the output directory. No network, no randomness, no environment input —
// two runs write the same bytes.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// which writes out/entry.png, byte-identical on every run.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576; // the gate's 1 MiB cap
const MAX_SIDE = 1024; // the gate's 1024 px cap on each side

const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

const bytes = readFileSync(picture);
const problems = checkPicture(bytes);
if (problems.length > 0) {
  for (const p of problems) console.error("main.ts: " + p);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(picture, target);
console.log(
  `main.ts: entry.png (${bytes.length} bytes, ${readPngSize(bytes).width}x${readPngSize(bytes).height}) -> ${target}`,
);

// Every gate limit the picture breaks, as plain lines; empty when it is
// inside them all. The gate re-checks the whole file itself, so passing
// here is a local sanity check, not a promise.
function checkPicture(b: Buffer): string[] {
  const found: string[] = [];
  if (b.length > MAX_BYTES) {
    found.push(`entry.png is ${b.length} bytes, past the ${MAX_BYTES} byte cap`);
  }
  const size = readPngSize(b);
  if (size === null) {
    found.push("entry.png is not a PNG (its first bytes are not the PNG signature)");
  } else if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
    found.push(`entry.png is ${size.width}x${size.height}, past the ${MAX_SIDE}x${MAX_SIDE} cap`);
  } else if (size.width < 1 || size.height < 1) {
    found.push(`entry.png is ${size.width}x${size.height}, smaller than 1x1`);
  }
  return found;
}

// Width and height from a PNG's IHDR chunk, or null when the bytes are not
// a PNG at all. Only the first 24 bytes are read.
function readPngSize(b: Buffer): { width: number; height: number } | null {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 24) return null;
  for (let i = 0; i < signature.length; i++) {
    if (b[i] !== signature[i]) return null;
  }
  if (b.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}
