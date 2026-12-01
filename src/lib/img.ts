// srcset helpers on top of astro:assets (AVIF/WebP, several widths). Used where <Picture> is not enough:
// art direction in the hero (two crops) and the LCP preload link.
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

export type Format = "avif" | "webp" | "jpg";
const QUALITY: Record<Format, number> = { avif: 60, webp: 76, jpg: 78 };

export async function srcset(src: ImageMetadata, widths: number[], format: Format): Promise<string> {
  const usable = widths.filter((w) => w <= src.width);
  if (!usable.length) usable.push(src.width);
  const parts = await Promise.all(
    usable.map(async (w) => {
      const img = await getImage({ src, width: w, format, quality: QUALITY[format] });
      return `${img.src} ${w}w`;
    }),
  );
  return parts.join(", ");
}

export async function single(src: ImageMetadata, width: number, format: Format = "jpg") {
  return getImage({ src, width: Math.min(width, src.width), format, quality: QUALITY[format] });
}
