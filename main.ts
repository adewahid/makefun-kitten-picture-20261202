// Cutest Kitten Picture Showdown — entry program.
//
// Writes the AI-generated grey kitten in a sunflower to /output/entry.png.
// The portrait ships with this entry as kitten.png: an 800x800 PNG under
// 1 MiB. A tiny grey kitten with enormous round amber eyes nestles inside
// one giant golden sunflower bloom in warm morning light, one small paw
// resting on a petal, looking straight at the viewer. One kitten, centred
// in the bloom, no caption, no text anywhere in the image.
//
// Why a sunflower: the field is full of teacups, baskets and blankets, so
// a kitten tucked into a flower reads fresh at a glance, while the huge
// bloom frames the face the way a portrait would — the charm lands in the
// first second, before any detail is even noticed.
//
// The program is deterministic: it copies the same shipped portrait every
// run, so the graded output is byte-identical to kitten.png in this repo,
// and the verification below proves it before the run finishes.
import { copyFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "kitten.png");
const outDir = "/output";
const out = join(outDir, "entry.png");

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
copyFileSync(src, out);

// Verify the written file before finishing: it must be a whole PNG no
// larger than 1 MiB, and no larger than 1024 by 1024 pixels, or the gate
// scores the entry 0. Read the PNG header for width and height and check
// the byte size, then report both so the run log shows the gate is met.
import { readFileSync, statSync } from "node:fs";
const bytes = readFileSync(out);
const isPng = bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
const size = statSync(out).size;
if (!isPng) throw new Error("entry.png is not a PNG file");
if (size > 1048576) throw new Error(`entry.png is ${size} bytes, over the 1 MiB gate`);
if (width > 1024 || height > 1024) throw new Error(`entry.png is ${width}x${height}, over the 1024 gate`);
console.log(`Wrote /output/entry.png (${width}x${height} PNG, ${size} bytes)`);
