import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { cacheLife } from "next/cache";
import sharp from "sharp";
import { STORIES_DIR } from "./content/stories";
import { webpSize } from "./webp";

export type ImageSizes = Record<string, { width: number; height: number }>;

/**
 * Width and height of each WebP picture in a story's directory, for figures with explicit sizes. Cached: reading
 * binary files while prerendering counts as uncached I/O under Cache Components.
 */
export async function storyImageSizes(slug: string): Promise<ImageSizes> {
  "use cache";
  cacheLife("max");
  const dir = path.join(STORIES_DIR, slug);
  const out: ImageSizes = {};
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".webp"))) {
    const size = webpSize(readFileSync(path.join(dir, f)));
    if (size) out[f] = size;
  }
  return out;
}

/** The Builder Story cover (cover-<lang>.webp, 1600×900, made by design/builder-story/export.mjs). */
export const coverFile = (lang: "en" | "zh") => `cover-${lang}.webp`;

/**
 * A story's Builder Story cover fitted into a share card of `width`×`height` on the cover's paper colour, as base64
 * PNG; undefined when the story has no cover in that language. Cached, so it is made once at build time.
 */
export async function storyCoverPng(slug: string, lang: "en" | "zh", width: number, height: number): Promise<string | undefined> {
  "use cache";
  cacheLife("max");
  const file = path.join(STORIES_DIR, slug, coverFile(lang));
  if (!existsSync(file)) return undefined;
  const png = await sharp(file).resize(width, height, { fit: "contain", background: "#F2EEE6" }).png().toBuffer();
  return png.toString("base64");
}
