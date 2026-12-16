# PhotoPark Website: Project Rules

Static marketing website for PhotoPark, a professional photo and digital printing studio. Showcase only: no backend, no forms, no cart, no login.

## Environment (IMPORTANT, Windows, restricted machine)
- Windows 11, PowerShell. No admin rights. Do not try to install anything system-wide.
- Node is a portable unzip at `C:\tools\node-v26.14.0-win-x64`. PowerShell blocks `npm.ps1`, so ALWAYS use `npm.cmd` and `npx.cmd` (never bare `npm`/`npx`). Example: `npm.cmd run dev`, `npx.cmd create-next-app@latest`.
- Git may not be installed. Do not run git commands and do not try to install Git. If a tool wants git, skip it.
- The project folder is `C:\printstudio-site`. Keep Node itself OUT of this folder.

## Inputs already in the folder
- `assets/`: Google Stitch design exports (HTML/CSS code and screenshots), one subfolder per page (e.g. `photopark_about`, `photopark_gallery`), plus `assets/logo` and `assets/machine`. These are the visual source of truth. Read ALL of them before building.
- `docs/content.md`: the copy and page structure. The visual design comes from `assets/`, the words come from `docs/content.md`. If the design has text that differs, the copy in `docs/content.md` wins, but keep the layout.

## Tech stack
- Next.js (App Router, latest stable) + TypeScript
- Tailwind CSS (latest, as installed by create-next-app)
- Motion (`motion` package, formerly Framer Motion) for tasteful animations
- Lenis for smooth scrolling (respect reduced motion)
- `next/font` for Google fonts used in the designs
- Static export: in `next.config.ts` set `output: "export"`, `images: { unoptimized: true }`, and `trailingSlash: true`. No API routes, no server actions, no middleware, no runtime server features.

## Architecture rules
- All copy and placeholders live in `src/content/site.ts` (typed). Components receive content as props or import it; no hard-coded page text in components.
- Design tokens (colours, radii, fonts) live once as CSS variables / Tailwind theme in `src/app/globals.css`. The brand accent must be a SINGLE variable so it can be swapped easily. The logo's red is approximately `#F00000`; if the Stitch design uses a different accent, keep the design's accent but expose it as one variable and flag the mismatch in your summary.
- Shared components in `src/components/` (Navbar, Footer, Section, CTA, ServiceCard, GalleryGrid, ProcessTimeline, FAQ, etc.). No copy-pasted markup across pages.
- Pages: `/`, `/services`, `/gallery`, `/how-it-works`, `/studio`, `/about`, `/contact`. If the exported designs include a different set of pages, build what the designs show and tell me the difference.
- Images in `public/images/`. Placeholders in `public/images/placeholders/`. Logo in `public/images/logo/`. The supplied logo PNG has a white background and lots of empty margin: crop it, and create a transparent version for dark sections (or use it on light surfaces only), and tell me if a vector/transparent original is needed from the owner.
- `{{PLACEHOLDER}}` values from `docs/content.md` render as clearly-visible placeholders in dev and are all defined in one place. Sections marked "hide until supplied" (testimonials, stats, team, milestones) must render nothing when their data is empty. Do NOT invent testimonials, stats, phone numbers, or addresses.
- Contact is links only: `tel:`, `mailto:`, `https://wa.me/...`. No form.
- Gallery filtering is client-side only.

## Quality bar
- Fully responsive: mobile first (360px) through large desktop. Check every page at 360, 768, 1280, 1536.
- Accessibility: semantic landmarks, one `h1` per page, alt text, visible focus states, AA contrast, `prefers-reduced-motion` respected, keyboard-usable nav and FAQ accordion.
- Performance: no layout shift (set image dimensions), lazy-load below-the-fold images, minimal client JS (use client components only where needed, e.g. nav toggle, gallery filter, animations).
- SEO: per-page `metadata` (title + description from `docs/content.md`), Open Graph basics, `sitemap` and `robots` that work with static export, a favicon from the logo.
- Clean, readable, commented-where-needed code. No unused files or dead code. ESLint and TypeScript must pass with zero errors.

## Definition of done for every phase
1. `npm.cmd run build` succeeds with no errors or warnings that matter.
2. `npm.cmd run lint` passes.
3. Start `npm.cmd run dev` and report the URL so I can look at it.
4. Summarise what changed in a few lines, and list anything you could not do or had to assume.

## Deployment prep (end of project)
- Output of `npm.cmd run build` goes to `out/`. Vercel will build it from the repo, so it only needs source files.
- Create a proper `.gitignore` (node_modules, .next, out, .env*, .vercel).
- Write a short `README.md` with: how to run locally, where to edit content, how to replace placeholder images, how to deploy.
- Before I upload to GitHub I will delete `node_modules` and `.next`. Tell me exactly which folders to delete and which to upload.