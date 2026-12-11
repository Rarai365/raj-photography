import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { contactContent as contact } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Contact — Raj Photography',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 sm:px-10 py-20 sm:py-28">
      <div className="grid sm:grid-cols-2 gap-16">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-brass mb-3">
            Contact
          </p>
          <h1 className="font-display text-4xl sm:text-5xl mb-8">
            {contact.heading}
          </h1>
          <p className="text-mute text-sm leading-relaxed max-w-sm mb-12">
            {contact.intro}
          </p>

          <dl className="space-y-6 text-sm">
            {contact.email && (
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-mute mb-1">
                  Email
                </dt>
                <dd>
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-brass transition-colors"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
            )}
            {contact.phone && (
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-mute mb-1">
                  Phone
                </dt>
                <dd>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                    className="hover:text-brass transition-colors"
                  >
                    {contact.phone}
                  </a>
                </dd>
              </div>
            )}
            {contact.studio && (
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-mute mb-1">
                  Studio
                </dt>
                <dd className="text-mute">{contact.studio}</dd>
              </div>
            )}
            {contact.socials.length > 0 && (
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-mute mb-1">
                  Social
                </dt>
                <dd className="flex flex-wrap gap-6 mt-1">
                  {contact.socials.map((s) => (
                    <a
                      key={s.url}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-brass transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>

        <ContactForm email={contact.email} />
      </div>
    </div>
  );
}
