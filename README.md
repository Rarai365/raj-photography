# Raj Photography

Portfolio site built with Next.js (App Router) + TypeScript + Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing the site (no code)

Photos, the home background, About page and contact info are edited at
**`/admin`** (Sveltia CMS). See [ADMIN-GUIDE.md](ADMIN-GUIDE.md).

## Structure

- `app/` — pages: home, `/work` (gallery), `/about`, `/contact`
- `components/` — `Nav`, `Footer`, `Gallery` (filterable), `PhotoCard`, `ContactForm`
- `content/` — editable content (JSON), written by the admin:
  - `photos.json` — gallery photos (image, title, category, featured)
  - `home.json`, `about.json`, `contact.json` — page text and images
  - `gallery.json` — Work page heading and filter categories
- `lib/content.ts` — typed access to the content files
- `lib/photos.ts` — loads photos and reads image dimensions with `sharp` at build time
- `public/admin/` — the admin page (`index.html`) and its forms (`config.yml`)
- `public/images/work/` — original photos; `public/images/uploads/` — admin uploads

## Deploying

Easiest path is [Vercel](https://vercel.com) (`vercel deploy`) since this is
a standard Next.js app — or `npm run build && npm start` on any Node host.
