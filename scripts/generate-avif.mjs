// AVIF versions of the hero cut-out and the 3D artwork, made from the largest
// WebP of each: under half the bytes. The WebPs stay as the fallback for
// browsers without AVIF. Run after replacing any of them:
//   node scripts/generate-avif.mjs
import { readdirSync } from "node:fs";
import sharp from "sharp";

const ART = "src/assets/art/";
const PHOTO = "src/assets/photos/kishore-kumar-mindset-coach-cutout-";

const jobs = [
  { from: `${PHOTO}900.webp`, to: PHOTO, widths: [420, 640, 900], quality: 56 },
  ...readdirSync(ART)
    .filter((f) => f.endsWith("-720.webp"))
    .map((f) => ({ from: ART + f, to: ART + f.replace("720.webp", ""), widths: [320, 480, 720], quality: 52 })),
];

let total = 0;
for (const { from, to, widths, quality } of jobs) {
  for (const w of widths) {
    const { size } = await sharp(from).resize(w).avif({ quality, effort: 7 }).toFile(`${to}${w}.avif`);
    total += size;
  }
}
console.log(`${jobs.length} images, ${(total / 1024).toFixed(0)}KB of AVIF`);
