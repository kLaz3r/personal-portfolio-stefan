# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Job-application-focused full-stack developer portfolio for Stefan Nasturas. Built with Astro 7.5.2, TypeScript 6.0 (strict), and Tailwind CSS 4.3.5. The site is content-led and statically generated: a single-page home, five static project case studies (three personal projects plus two paid client projects), and a printable HTML resume.

## Commands

```bash
pnpm install         # install dependencies
pnpm dev             # dev server on http://localhost:4321
pnpm build           # production build to dist/
pnpm preview         # serve production build locally
pnpm start           # alias for astro preview
pnpm lint            # ESLint flat config (ESLint 10 + eslint-plugin-astro + typescript-eslint; TypeScript held at 6.0.x for typescript-eslint peer range)
pnpm typecheck       # astro check
pnpm generate-og     # regenerate public/og-image.png (satori + @resvg/resvg-wasm)
```

## Structure

- `src/pages/` — file-based routes: `index.astro` (home), `projects/[slug].astro` (static case studies via `getStaticPaths`), `resume.astro`, `404.astro`, `robots.txt.ts`, `sitemap.xml.ts`.
- `src/layouts/Layout.astro` — shared HTML shell, metadata/OG/Twitter tags, favicon/manifest links, inline theme initializer, Matomo analytics, skip link, Navbar, Footer.
- `src/data/profile.ts` — profile, contact, skills, experience (including paid freelance client work), education, `SITE_URL`.
- `src/data/projects/` — `types.ts`, `forma.ts`, `nuvtra.ts`, `photoweave.ts` (personal), `logotip.ts`, `primafresh.ts` (paid client), `index.ts` (helpers: `personalProjects`, `clientProjects`, `flagshipProject`, `otherPersonalProjects`, `getProjectCategoryLabel`, `getLiveLinkLabel`).
- `src/components/Navbar.astro` (mobile menu, theme toggle, scroll spy in a small vanilla script), `ScrollProgressBar.astro`, `PrintButton.astro`, `Footer.astro`, `Icon.astro` (inline SVG icon set), `home/*.astro` sections, `ProjectCard.astro`, `CaseStudySectionView.astro`, `CodeBlock.astro`, `Diagram.astro`/`DiagramFrame.astro`, `ProjectImage.astro`, `ProjectNavigation.astro`, `CodeIcon.astro`, `QuestionMarkIcon.astro`.
- `src/styles/globals.css` — Tailwind 4 entry, font import, theme tokens, component classes, CSS animations, print styles.
- `scripts/generate-og-image.mjs` — builds `public/og-image.png` using `satori` + `@resvg/resvg-wasm`.
- `astro.config.mjs` — site URL, Tailwind Vite plugin, `trailingSlash: "never"`, `build.format: "file"`, legacy redirects.
- `vercel.json` — clean URLs, legacy redirects (including wildcard subpaths), security headers, image cache headers.
- `public/ss/` — project cover/screenshot assets; `public/images/`, `public/graphics-gallery/`, `public/mockups/` preserve old assets (not referenced by current pages).
- `public/` root also holds `manifest.json`, `favicon.ico`, `icon0.svg`, `icon1.png`, `apple-icon.png`.

## Architecture / conventions

- Pages and content components are static `.astro` components with zero framework runtime. Client-side JS is limited to small vanilla scripts in `Navbar.astro`, `ScrollProgressBar.astro`, `PrintButton.astro`, plus inline theme initialization and Matomo in `Layout.astro`. Do not add React/Next or the `motion` library to content pages.
- Home page `ProjectsSection.astro` renders two visibly separate groups: Personal Projects (Forma flagship card + Nuvtra/PhotoWeave cards) and a distinct Client Work panel (Logotip, PrimaFresh) with "Paid Client Project" labels. Project category is typed as `"personal" | "client"` in `src/data/projects/types.ts`.
- Hero primary CTA is the Resume link and the secondary CTA is Contact; keep the CV/contact focus.
- Animations are CSS-only: `.reveal` uses scroll-driven `animation-timeline: view()` as progressive enhancement; hero entrance/scroll cue keyframes are disabled under `prefers-reduced-motion`. Content stays visible without JS.
- Theme is a `light`/`dark` class on `<html>`, initialized before paint from `localStorage`/`prefers-color-scheme`; toggles update the class, `color-scheme`, and `localStorage`. Icons use `dark:hidden`/`hidden dark:block` so the correct icon shows immediately.
- Theme tokens: light/dark define `--brand-primary` (#fdb00a), `--brand-text` (contrast-safe amber for text: #8a5a00 light / #fdb00a dark), `--text-secondary`, `--background`, `--background-secondary`, `--background-tertiary`, `--surface`, `--surface-strong`. Buttons: `.btn-primary`, `.btn-outline`, `.btn-small`; cards: `.card-surface`; eyebrow: `.eyebrow`.
- Font: Montserrat via `@fontsource-variable/montserrat` imported in `src/styles/globals.css`; `--font-montserrat-next` in `:root` maps Tailwind `font-montserrat`/`font-sans` to it.
- Metadata: every page passes title/description/canonical/OG/Twitter props to `Layout.astro`; canonical and OG image URLs are resolved against `SITE_URL`; JSON-LD `Person` is emitted in `src/pages/index.astro`.
- Astro `build.format: "file"` makes `Astro.url.pathname` include `.html` during build (e.g. `/resume.html`), so `Navbar.astro` strips `.html` and maps `/index` to `/` before computing active nav states.
- Case study content: never invent metrics, users, dates, or features. Facts must come from project repos or owner review; `OWNER_REVIEW.md` tracks open questions. Diagrams are HTML/CSS rendered from typed `Diagram` objects in `src/data/projects/types.ts`.
- Outbound links use `target="_blank" rel="noopener noreferrer"` with visually hidden "(opens in a new tab)" text; images have meaningful alt or empty alt if decorative.
- Tailwind 4 is wired through `@tailwindcss/vite` in `astro.config.mjs` (no PostCSS config). Legacy redirects/headers for Vercel live in `vercel.json`; Astro config also emits static redirects for the four legacy top-level routes.

## Key facts / source-of-truth

- Canonical URL defaults to `https://stefannasturas.vercel.app` (`PUBLIC_SITE_URL` override; legacy `NEXT_PUBLIC_SITE_URL` also accepted).
- Contact: `klazer220033@gmail.com`, GitHub `kLaz3r`, LinkedIn `stefan-nasturas`.
- Projects (in order): Forma (flagship personal), Nuvtra (personal), PhotoWeave (personal), Logotip Website (paid client), PrimaFresh Website (paid client). Old `github.com/photoweave/` link is dead; correct repo is `github.com/kLaz3r/photoweave`.
- Client repos (`logotip-website-astro`, `primafresh-website`) are private and return 404 publicly; the client case studies link to verified live sites and show a `sourceNote` instead of a repo link.
- Logotip's new Astro build is live at `https://logotip-website-astro.vercel.app/` (noindex Vercel deployment); `https://www.logotip.ro/` still serves the legacy WordPress site, so domain cutover is noted as pending. PrimaFresh is live at `https://primafresh.ro/`.
- Case study screenshots live in `public/ss/` as optimized WebP files named `<project>-*.webp`; `ImageAsset.half` renders mobile screenshots in a two-column pair.
- No test runner in this portfolio repo. Do not add a CV PDF unless the owner supplies the current one; `/resume` prints to PDF from the browser.
- Matomo analytics script preserved in `src/layouts/Layout.astro`.
- Vercel deployment should use the Astro preset (`astro build` → `dist`); `vercel.json` sets `cleanUrls: true` and `trailingSlash: false`.
