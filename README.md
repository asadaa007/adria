# Adria Ételbár – Marketing Website

Modern Next.js marketing site for **Adria Ételbár** (Debrecen, Hungary).

## Features

- Premium street-food brand design with warm palette and Unsplash imagery
- Home, Menu, Contact, Privacy, and Terms pages
- Full menu data with search and category filters
- SEO: metadata, sitemap, robots.txt, Restaurant JSON-LD
- Accessible navigation, skip link, reduced-motion support
- Cookie banner aligned with no analytics/ads tracking on this site
- Primary CTA: **Call to order** (`+36 70/386-5860`)

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/           # Routes (/, /etlap, /kapcsolat, /adatvedelem, /aszf)
  components/    # UI, layout, sections, menu browser
  config/        # site, menu, images, legal content
  lib/           # utils, SEO helpers
```

## Content Updates

- Business info: `src/config/site.ts`
- Menu items: `src/config/menu.ts`
- Images: `src/config/images.ts`
- Legal text: `src/config/legal.ts`

## Build

```bash
npm run build
npm start
```
