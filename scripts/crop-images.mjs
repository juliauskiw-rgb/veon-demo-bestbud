// Crops client photos (content/client-images) by the frames from design/concept.md (§ «Зображення»)
// into src/assets/img; astro:assets then generates AVIF/WebP srcsets from these crops.
// Run once after the client photos change: `node scripts/crop-images.mjs`.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = path.resolve("..", "content", "client-images");
const OUT = path.resolve("src", "assets", "img");
fs.mkdirSync(OUT, { recursive: true });

// [source, output, left, top, width, height] in px of the original; null = whole image
const frames = [
  ["1698390416753808.jpg", "hero-wide.jpg", 0, 880, 2760, 970],
  ["1698390416753808.jpg", "hero-mobile.jpg", 300, 800, 1800, 1350],
  ["elegancemain2026.jpg", "house-elegant.jpg", 0, 140, 600, 272],
  ["comfortmain2026.jpg", "house-comfort.jpg", 0, 0, 600, 272],
  ["24-1-1.jpg", "house-grand.jpg", 0, 20, 1000, 455],
  ["grandplus2026.jpg", "house-grandplus.jpg", 0, 20, 600, 272],
  ["cottageresmain2026.jpg", "house-cottage.jpg", 0, 30, 600, 272],
  ["royalmain2026.jpg", "house-royal.jpg", 0, 100, 600, 272],
  ["scandresplusmain2026.jpg", "house-scandplus.jpg", 0, 0, 600, 272],
  ["25-1-1.jpg", "house-scand.jpg", 20, 236, 933, 424], // concept: y 218; badge ends at y 232 — moved down, width kept at 11:5,
  ["scanditownmain2026.jpg", "house-scanditown.jpg", 0, 0, 600, 272],
  ["banner10-26.jpg", "town-beverly.jpg", null],
  ["banner09-26.jpg", "about-street.jpg", null],
  ["yt-RrtxqNYt0WU.jpg", "video-cover.jpg", null],
];

for (const [src, out, left, top, width, height] of frames) {
  let img = sharp(path.join(SRC, src));
  if (left !== null) img = img.extract({ left, top, width, height });
  await img.jpeg({ quality: 90, mozjpeg: true }).toFile(path.join(OUT, out));
  console.log("ok", out);
}
fs.copyFileSync(path.join(SRC, "logo.png"), path.join(OUT, "logo.png"));
