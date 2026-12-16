# PhotoPark website

Static marketing site for PhotoPark, a professional photo and digital printing studio.
Built with Next.js (App Router, static export), TypeScript, Tailwind CSS, Motion and Lenis.
No backend, forms, cart or login. Contact is by WhatsApp, phone and email links only.

Pages: Home, Services, Gallery, How It Works, Our Studio, About, Contact.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # ESLint
npm run build    # static export into out/
```

On Windows PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd` instead
(`npm.cmd run dev`).

## Where to edit content

**Everything lives in [`src/content/site.ts`](src/content/site.ts).** Components contain no page text.

- Anything written as `{{LIKE_THIS}}` is a value the owner still has to supply. In the browser these
  show as dashed yellow chips so none can be missed. Replace the string in `site.ts` and the chip disappears.
- Start with the `business` block at the top: phone, WhatsApp, email, address, hours, city, Google Maps
  link, and the Instagram/Facebook URLs (leave those as `""` to hide the icons).
- Sections that must stay hidden until real data exists render nothing while their list is empty:
  - `stats` (Home stats band)
  - `testimonials` (Home testimonials)
  - `aboutPage.milestones` and `aboutPage.team` (About page)
- Page titles and descriptions for search engines are the `seo` object on each page's content block.
- The site address (used for canonical URLs, Open Graph, the sitemap and robots.txt) is `business.siteUrl`.

## Where to edit the look

Design tokens (colours, fonts, spacing, radii) are CSS variables in
[`src/app/globals.css`](src/app/globals.css). The brand red is one variable, `--brand`; change it there
and every red accent and its derived shades follow.

## Replace the placeholder images

Placeholders live in `public/images/placeholders/` (`portrait.svg`, `landscape.svg`, `square.svg`).

1. Put your real photos in `public/images/` (for example `public/images/gallery/`).
   Use JPG/WebP, about 1600 px on the long edge.
2. In `site.ts`, point the matching `image` entries at the new files and set the real `width` and
   `height` of each file (this reserves space so the page does not jump while loading):
   - `galleryItems` (Gallery page and Home "Recent work"): the 16 gallery tiles
   - `home.hero.samples`: the four hero prints
   - `studioPage.behindTheScenes.photos`: the Studio photo strip
   - `aboutPage.storyImage` and `aboutPage.team[].photo`: About page
   - `pressPhoto`: the press photo on Home and Studio
   - `services[].image` (optional): a real photo per service row; without it the landscape placeholder shows

The logo is `public/images/logo/logo.png` (raster). Ask the owner for an SVG or a high-resolution
original when available. The favicon is `src/app/icon.png`, and the social share image is
`public/images/og-image.png` (1200x630).

## Deploy

`next.config.ts` sets `output: "export"`, so `npm run build` writes a plain static site to `out/`.

**Vercel (recommended):** push the repository to GitHub, import it in Vercel, and keep the defaults
(framework: Next.js). Vercel builds it from source; the `out/` folder is not needed in the repository.

**Any static host:** run `npm run build` and upload the contents of `out/`.

Before the first deploy, fill in the placeholders in `site.ts` and check `business.siteUrl`.

## Project layout

```
src/app/          Routes (one folder per page), layout, sitemap, robots, favicon, 404
src/components/   Shared UI (Navbar, Footer, Section, PageHeader, CtaBand, Faq, GalleryBrowser, ...)
src/content/      site.ts: all copy and owner-supplied facts
src/lib/          Small helpers (placeholder detection, page metadata)
public/images/    Logo, press photo, placeholder images
docs/             Original content brief
```
