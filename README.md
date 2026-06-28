# Midas Travel & Tours

Marketing website for **Midas Travel & Tours** — a Pakistan-based travel agency
specialising in **Hajj & Umrah** packages and **international tours** (Dubai,
Thailand, Azerbaijan, Türkiye).

Built with **Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui**,
fully statically generated (SSG) and SEO-optimised.

## Getting started

```bash
npm install      # first time only
npm run dev      # http://localhost:3000
npm run build    # production build (all pages prerender to static HTML)
npm run start    # serve the production build
```

## Project structure

```
app/
  layout.tsx           Root layout: fonts, global SEO metadata, header/footer, JSON-LD
  page.tsx             Home (landing) page
  hajj-umrah/page.tsx  Hajj & Umrah packages, process, inclusions, FAQ
  tours/page.tsx       International tour destinations
  contact/page.tsx     Contact details, enquiry form, map
  sitemap.ts           Auto-generated /sitemap.xml
  robots.ts            Auto-generated /robots.txt
  manifest.ts          PWA web manifest
  opengraph-image.tsx  Auto-generated social share image (1200×630)
components/
  layout/              Header, footer, logo
  sections/            Reusable page sections (hero, services, packages, FAQ, CTA…)
  ui/                  shadcn/ui + custom primitives (figure, reveal, icons…)
  seo/json-ld.tsx      Structured-data helpers
lib/
  site.ts              ← EDIT: business name, phone, WhatsApp, email, address, socials
  content.ts           ← EDIT: packages, prices, destinations, testimonials, FAQs
```

## Editing content

- **Business details** (phone, WhatsApp, email, address, domain, socials):
  `lib/site.ts`. Update `url` to your live domain so SEO tags & sitemap are correct.
- **Packages, prices, destinations, testimonials, FAQs:** `lib/content.ts`.
- **Photos:** the design uses elegant branded gradient placeholders. To use real
  photography, drop image files in `public/images/` and pass `src="/images/your.jpg"`
  to the `<Figure>` component (in `components/sections/destinations.tsx` and
  `app/tours/page.tsx`). No other changes needed.

## SEO features

- Static generation (SSG) — every page ships as crawlable HTML.
- Per-page `<title>`, meta description, canonical URLs, Open Graph & Twitter cards.
- JSON-LD structured data: `TravelAgency`, `WebSite`, `Service`, `FAQPage`,
  `BreadcrumbList`.
- `sitemap.xml`, `robots.txt`, web manifest, generated OG image.
- Semantic HTML, accessible nav, `prefers-reduced-motion` support.

## Deploy

Optimised for **Vercel**: push to a Git repo and import, or run `vercel`.
Any Node host works via `npm run build && npm run start`.

> ⚠️ Placeholder data: phone numbers, prices, address and credentials in
> `lib/site.ts` and `lib/content.ts` are samples — replace with real details
> before going live.
