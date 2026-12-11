import type { Metadata } from 'next';
import Gallery from '@/components/Gallery';
import { getPhotos } from '@/lib/photos';
import { galleryContent as gallery } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Work — Raj Photography',
};

export default async function WorkPage() {
  const photos = await getPhotos();
  // Only show filter buttons for categories that actually have photos.
  const used = new Set(photos.map((p) => p.category));
  const categories = gallery.categories.filter((c) => used.has(c.slug));

  return (
    <div className="mx-auto max-w-6xl px-6 sm:px-10 py-20 sm:py-28">
      <p className="text-xs uppercase tracking-[0.3em] text-brass mb-3">
        Portfolio
      </p>
      <h1 className="font-display text-4xl sm:text-5xl mb-16 max-w-2xl">
        {gallery.heading}
      </h1>

      <Gallery photos={photos} categories={categories} />
    </div>
  );
}
