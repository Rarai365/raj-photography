import type { Metadata } from 'next';
import Image from 'next/image';
import { aboutContent as about } from '@/lib/content';
import { imageSize } from '@/lib/photos';

export const metadata: Metadata = {
  title: 'About — Raj Photography',
};

export default async function AboutPage() {
  const { w, h } = await imageSize(about.image);

  return (
    <div className="mx-auto max-w-6xl px-6 sm:px-10 py-20 sm:py-28">
      <div className="grid sm:grid-cols-2 gap-12 sm:gap-20 items-start">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-brass mb-3">
            About
          </p>
          <h1 className="font-display text-4xl sm:text-5xl mb-8">
            {about.heading}
          </h1>
          <div className="space-y-5 text-mute text-sm leading-relaxed">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        {about.image && (
          <div
            className="relative w-full bg-panel"
            style={{ aspectRatio: `${w} / ${h}` }}
          >
            <Image
              src={about.image}
              alt={about.heading}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-16 mt-28">
        {about.timeline.length > 0 && (
          <div>
            <h2 className="text-xs uppercase tracking-[0.3em] text-brass mb-8">
              Timeline
            </h2>
            <ul className="space-y-6">
              {about.timeline.map((t, i) => (
                <li key={i} className="flex gap-6 border-b border-line pb-6">
                  <span className="font-display text-brass text-lg w-16 shrink-0">
                    {t.year}
                  </span>
                  <span className="text-sm text-mute leading-relaxed">
                    {t.event}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {about.kit.length > 0 && (
          <div>
            <h2 className="text-xs uppercase tracking-[0.3em] text-brass mb-8">
              Kit
            </h2>
            <ul className="space-y-4">
              {about.kit.map((e, i) => (
                <li key={i} className="text-sm text-mute border-b border-line pb-4">
                  {e}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
