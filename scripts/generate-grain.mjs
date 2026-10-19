// Writes app/grain.png, the site's grain: a square PNG whose alpha channel is
// noise and whose colour is unused (the CSS mask reads only the alpha; the
// colour comes from --color-grain). Run it once; the PNG is committed.
//
//   node scripts/generate-grain.mjs [size] [levels]
//
// A fixed seed makes it reproducible. Fewer alpha levels compress better and
// read the same at the grain's opacity.
import { writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";

const size = Number(process.argv[2] ?? 128);
const levels = Number(process.argv[3] ?? 8);

// mulberry32: a small seeded generator, so every run draws the same noise.
let seed = 7;
function random() {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

// Greyscale + alpha, 8 bits each: one filter byte per row, then [0, alpha].
const step = 255 / (levels - 1);
const rows = Buffer.alloc(size * (1 + size * 2));
for (let y = 0; y < size; y++) {
  const row = y * (1 + size * 2);
  for (let x = 0; x < size; x++) {
    rows[row + 1 + x * 2 + 1] = Math.round(
      Math.floor(random() * levels) * step,
    );
  }
}

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buffer) {
  let c = 0xffffffff;
  for (const byte of buffer) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type), data]);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}

const header = Buffer.alloc(13);
header.writeUInt32BE(size, 0);
header.writeUInt32BE(size, 4);
header.set([8, 4, 0, 0, 0], 8); // 8-bit, greyscale + alpha, no interlace

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk("IHDR", header),
  chunk("IDAT", deflateSync(rows, { level: 9 })),
  chunk("IEND", Buffer.alloc(0)),
]);

const out = new URL("../app/grain.png", import.meta.url);
writeFileSync(out, png);
console.log(
  `app/grain.png: ${size}×${size}, ${levels} levels, ${png.length} bytes`,
);
