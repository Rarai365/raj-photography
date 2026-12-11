// Site text and settings, edited from /admin (Sveltia CMS) and stored in /content.
import home from '@/content/home.json';
import about from '@/content/about.json';
import contact from '@/content/contact.json';
import gallery from '@/content/gallery.json';

export type HomeContent = {
  background: string;
  eyebrow: string;
  heading_line_1: string;
  heading_line_2: string;
  intro: string;
  featured_heading: string;
  services: { title: string; text: string }[];
};

export type AboutContent = {
  heading: string;
  image: string;
  paragraphs: string[];
  timeline: { year: string; event: string }[];
  kit: string[];
};

export type Social = { label: string; url: string };

export type ContactContent = {
  heading: string;
  intro: string;
  email: string;
  phone?: string;
  studio: string;
  socials: Social[];
};

export type GalleryContent = {
  heading: string;
  categories: { slug: string; label: string }[];
};

export const homeContent = home as HomeContent;
export const aboutContent = about as AboutContent;
export const contactContent = contact as ContactContent;
export const galleryContent = gallery as GalleryContent;
