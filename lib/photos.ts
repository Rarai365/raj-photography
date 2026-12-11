// Photo list, edited from /admin and stored in content/photos.json.
// Width/height are read from the image files at build time, so new uploads
// keep their natural shape in the gallery without anyone typing dimensions.
import path from 'node:path';
import fs from 'node:fs';
import sharp from 'sharp';
import data from '@/content/photos.json';

export type Category = string;

export type Photo = {
  src: string;
  category: Category;
  w: number;
  h: number;
  title: string;
  featured: boolean;
};

type Entry = {
  image: string;
  title?: string;
  category?: string;
  featured?: boolean;
};

const FALLBACK = { w: 4, h: 5 };

/** Pixel size of a file under /public (falls back to 4:5 if unreadable). */
export async function imageSize(src: string): Promise<{ w: number; h: number }> {
  if (!src || /^https?:\/\//.test(src)) return FALLBACK;
  const file = path.join(process.cwd(), 'public', decodeURIComponent(src.split('?')[0]));
  if (!fs.existsSync(file)) return FALLBACK;
  try {
    const meta = await sharp(file).metadata();
    if (!meta.width || !meta.height) return FALLBACK;
    // EXIF orientations 5–8 mean the photo is displayed rotated 90°.
    const rotated = (meta.orientation ?? 1) >= 5;
    return rotated
      ? { w: meta.height, h: meta.width }
      : { w: meta.width, h: meta.height };
  } catch {
    return FALLBACK;
  }
}

let cache: Promise<Photo[]> | null = null;

export function getPhotos(): Promise<Photo[]> {
  if (!cache) {
    const entries = ((data as { items?: Entry[] }).items ?? []).filter(
      (e) => e && e.image,
    );
    cache = Promise.all(
      entries.map(async (e) => ({
        src: e.image,
        title: e.title ?? '',
        category: e.category ?? '',
        featured: Boolean(e.featured),
        ...(await imageSize(e.image)),
      })),
    );
  }
  return cache;
}

/** Photos ticked "Show on Home page"; if none are ticked, an even spread. */
export async function getFeatured(count = 6): Promise<Photo[]> {
  const photos = await getPhotos();
  const picked = photos.filter((p) => p.featured);
  if (picked.length) return picked;
  const step = Math.max(1, Math.floor(photos.length / count));
  const out: Photo[] = [];
  for (let i = 0; i < photos.length && out.length < count; i += step) {
    out.push(photos[i]);
  }
  return out;
}
