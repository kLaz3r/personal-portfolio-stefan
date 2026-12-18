# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Job-application-focused full-stack developer portfolio for Stefan Nasturas. Built with Next.js 16.2.1 (App Router), TypeScript (strict), React 19, and Tailwind CSS 4.2.2. The site is content-led and statically generated: a single-page home, three static project case studies, and a printable HTML resume.

## Commands

```bash
pnpm install         # install dependencies
pnpm dev             # dev server on http://localhost:3000 (webpack mode)
pnpm build           # production build (webpack mode)
pnpm start           # serve production build
pnpm lint            # ESLint flat config (ESLint 9 pinned; ESLint 10 breaks plugin-react)
pnpm typecheck       # tsc --noEmit
pnpm generate-og     # regenerate public/og-image.png
```

**Termux note:** Turbopack native bindings are unavailable on Android/Termux, so dev/build scripts use `--webpack`. Keep this flag in package.json scripts.

## Structure

- `src/app/` — App Router routes: `/` (home), `/projects/[slug]`, `/resume`, `sitemap.ts`, `robots.ts`, error/not-found, `globals.css`, `layout.tsx`. (No root `loading.tsx`: keeping it caused unknown project slugs to stream a 200 soft-404.)
- `src/app/projects/[slug]/page.tsx` — generic static case-study template driven by typed data; `generateStaticParams` emits the three slugs and unknown slugs return a real 404 via `notFound()`.
- `src/data/profile.ts` — profile, contact, skills, experience, education, `SITE_URL`.
- `src/data/projects/` — `types.ts`, `forma.ts`, `nuvtra.ts`, `photoweave.ts`, `index.ts`.
- `src/components/Navbar.tsx` (client island: mobile menu, theme toggle, scroll spy), `ScrollProgressBar.tsx` (client), `Footer.tsx` (server), `home/*` sections (server), `ProjectCard.tsx`, `CaseStudySectionView.tsx`, `Diagram.tsx`, `ProjectImage.tsx`, `ProjectNavigation.tsx`, `PrintButton.tsx` (client).
- `src/contexts/ThemeContext.tsx` — dark/light theme via `useSyncExternalStore` + DOM class + localStorage.
- `scripts/generate-og-image.mjs` — builds `public/og-image.png` using `next/og.js` + React.
- `public/ss/` — project cover/screenshot assets; `public/images/`, `public/graphics-gallery/`, `public/mockups/` preserve old assets (not referenced by current pages).
- Legacy routes `/business`, `/gallery`, `/graphics-gallery`, `/blog` redirect to `/` in `next.config.ts`.

## Architecture / conventions

- Home, resume, and case-study pages are **Server Components** (static). Only Navbar, ScrollProgressBar, ThemeProvider, error boundary, and PrintButton are client components. Do not add `"use client"` or the `motion` library to content pages.
- Animations are CSS-only: `.reveal` uses scroll-driven `animation-timeline: view()` as progressive enhancement; hero entrance/scroll cue keyframes are disabled under `prefers-reduced-motion`. Content stays visible without JS.
- Theme tokens: light/dark define `--brand-primary` (#fdb00a), `--brand-text` (contrast-safe amber for text: #8a5a00 light / #fdb00a dark), `--text-secondary`, `--background`, `--background-secondary`, `--background-tertiary`, `--surface`, `--surface-strong`. Buttons: `.btn-primary`, `.btn-outline`, `.btn-small`; cards: `.card-surface`; eyebrow: `.eyebrow`.
- Font: Montserrat loaded via `next/font/google` with variable `--font-montserrat-next`; Tailwind `font-montserrat`/`font-sans` map to it.
- Metadata: root layout uses `metadataBase = SITE_URL`; every page exports its own metadata with canonical; JSON-LD `Person` on home.
- Case study content: never invent metrics, users, dates, or features. Facts must come from project repos or owner review; `OWNER_REVIEW.md` tracks open questions. Diagrams are HTML/CSS rendered from typed `Diagram` objects in `src/data/projects/types.ts`.
- Outbound links use `target="_blank" rel="noopener noreferrer"` with visually hidden "(opens in a new tab)" text; images have meaningful alt or empty alt if decorative.
- `next.config.ts` includes redirects, security headers, image cache headers, and `allowedDevOrigins: ["192.168.3.9"]`.

## Key facts / source-of-truth

- Canonical URL defaults to `https://stefannasturas.vercel.app` (`NEXT_PUBLIC_SITE_URL` override).
- Contact: `klazer220033@gmail.com`, GitHub `kLaz3r`, LinkedIn `stefan-nasturas`.
- Featured projects (in order): Forma, Nuvtra, PhotoWeave. Old `github.com/photoweave/` link is dead; correct repo is `github.com/kLaz3r/photoweave`.
- No test runner in this portfolio repo. Do not add a CV PDF unless the owner supplies the current one; `/resume` prints to PDF from the browser.
- Matomo analytics script preserved in root layout.
