import Image from 'next/image';
import Link from 'next/link';
import PhotoCard from '@/components/PhotoCard';
import { getFeatured } from '@/lib/photos';
import { homeContent as home } from '@/lib/content';

export default async function Home() {
  const feature = await getFeatured(6);

  return (
    <div>
      <section className="relative h-[92vh] min-h-[560px] w-full overflow-hidden">
        <Image
          src={home.background}
          alt="Raj Photography"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/60" />

        <div className="relative z-10 h-full mx-auto max-w-6xl px-6 sm:px-10 flex flex-col justify-end pb-24">
          <p className="text-xs uppercase tracking-[0.35em] text-brass mb-4">
            {home.eyebrow}
          </p>
          <h1 className="font-display text-5xl sm:text-7xl leading-[1.05] max-w-3xl">
            {home.heading_line_1}
            {home.heading_line_2 && (
              <>
                <br />
                {home.heading_line_2}
              </>
            )}
          </h1>
          <p className="mt-6 max-w-md text-mute text-sm leading-relaxed">
            {home.intro}
          </p>
          <div className="mt-10 flex gap-6">
            <Link
              href="/work"
              className="inline-flex items-center border border-bone/30 px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-bone hover:text-ink transition-colors"
            >
              View Work
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 text-xs uppercase tracking-[0.2em] text-mute hover:text-brass transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 sm:px-10 py-28">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-brass mb-3">
              Selected
            </p>
            <h2 className="font-display text-3xl sm:text-4xl">
              {home.featured_heading}
            </h2>
          </div>
          <Link
            href="/work"
            className="hidden sm:inline text-xs uppercase tracking-[0.2em] text-mute hover:text-brass transition-colors"
          >
            View all &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {feature.map((p) => (
            <PhotoCard key={p.src} photo={p} aspectRatio="4 / 5" />
          ))}
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 py-24 grid sm:grid-cols-3 gap-10">
          {home.services.map((item, i) => (
            <div key={item.title}>
              <p className="font-display text-brass text-lg mb-3">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="text-sm uppercase tracking-[0.15em] mb-3">{item.title}</h3>
              <p className="text-mute text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
