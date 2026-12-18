# Portfolio Rework — Handoff Report

Date: 2026-12-18

## Framework decision and rationale

**Kept Next.js 16 (App Router) instead of migrating to Astro.**

- The existing repository already carried substantial app-like client features (quote wizard, theme/language providers, modal gallery, lightbox, markdown blog) that would have had to be rewritten for Astro, adding high regression risk for little benefit.
- Next.js Server Components let the home, case studies, and resume render as static HTML at build time. Client JavaScript is limited to the navigation/theme island, scroll progress bar, error boundary, and a tiny print button; the old `motion`-driven client home was replaced with CSS-only progressive enhancement.
- Deployment stays on Vercel with the existing project settings, and the old visual language (amber accent, Montserrat, bordered full-height sections, oversized code motif, split hero, portrait, card styling) is preserved.
- Build/dev scripts use `--webpack` because Turbopack native bindings are unavailable on the Android/Termux host (the same approach works on Linux/macOS/Vercel).

## What changed

### Removed / archived unrelated positioning

- Removed the Graphics, Photography, and Business CTA sections from the home page and removed the `/graphics-gallery`, `/gallery`, `/business`, and `/blog` routes from the public information architecture. Old URLs now return permanent redirects to `/` via `next.config.ts`.
- Removed unused client/translation/blog/gallery code and the `sharp`-dependent `predev`/`prebuild` graphics generation hooks (which caused the baseline build to fail on Termux). All prior public assets remain untouched in `public/` and old code remains in git history.
- The site is now English-only for job applications; the previous client-side EN/RO toggle and translation files were removed with the legacy routes (preserved in git history). If a Romanian version is wanted later, dedicated localized routes would be the clean way to add it without making content pages client-rendered.
- One previously included project was removed from the portfolio at the owner's request: its case-study data file, cover asset, home card, route/sitemap entry, and references were deleted. Featured projects: Forma, Nuvtra, and PhotoWeave.

### Foundation

- `src/data/profile.ts` now holds verified profile, contact, skill-group, experience, education, and language data shared by the home page, resume, footer, and JSON-LD.
- New typed content model in `src/data/projects/` (`types.ts`, `forma.ts`, `nuvtra.ts`, `photoweave.ts`, `index.ts`) with reusable renderers (`ProjectCard`, `ProjectImage`, `CaseStudySectionView`, `Diagram`, `ProjectNavigation`).
- Reworked nav/footer/theme handling: logo + wordmark, anchor nav (Projects, Skills, Experience, About, Contact), Resume CTA, accessible mobile menu with focus trap/Escape, scroll spy with `aria-current`, theme toggle via `useSyncExternalStore`, skip link.
- Fixed theme/font wiring (next/font variable now actually used), added contrast-safe `--brand-text` token for amber text on light backgrounds, added button/card component classes in `globals.css`, reduced-motion support, and print styles.
- Metadata/SEO: canonical URL per page, Open Graph/Twitter tags, generated `/og-image.png`, `sitemap.ts`, `robots.ts`, manifest, icons, Person JSON-LD. Manifest updated to full-stack positioning.
- Home page (`/`) rewritten in static Server Components with six sections: Hero, Featured Projects, Technical Toolkit, Experience & Education, About, Contact. Layout rhythm, hero illustration, portrait, amber highlight, section dividers, and card styling preserved.

### Routes delivered

- `/` — single-page full-stack portfolio.
- `/projects/forma`, `/projects/nuvtra`, `/projects/photoweave` — static case studies with TOC, quick facts, stack sidebar, verified links, architecture/flow/sequence/ER diagrams, code excerpts, tables, captions/alt text, previous/next navigation.
- `/resume` — printable, accessible HTML resume built from verified facts with Print / Save as PDF.
- `/sitemap.xml`, `/robots.txt`, `/manifest.json`, `/og-image.png`.
- Redirects: `/business`, `/gallery`, `/graphics-gallery`, `/blog` (and subpaths) → `/` (308).

### Case studies and diagrams delivered

| Project | Diagrams | Code / tables | Evidence accuracy |
| --- | --- | --- | --- |
| Forma | Flow (board session), Architecture (browser/web/collab/Postgres), ER (core tables) | Persistence transaction excerpt, HTTP route table, benchmark callout from `docs/performance.md` | Grounded in repo README, ADRs, docs, code; cover is explicitly marked illustrative SVG |
| Nuvtra | Sequence (sign-in + authenticated request), Architecture, ER (12 core entities) | Upload route excerpt, API route-group table | Grounded in repo README, Drizzle schema/migrations (19 tables), 55 route handlers, code; screenshots from repo/existing assets |
| PhotoWeave | Flow (preview/export pipeline), Architecture (main thread/worker/storage) | Worker-bridge excerpt, storage table | Grounded in repo README/docs/code; corrected old inaccurate "Python Backend" tag; clean repo screenshot used |

### Content/facts needing Stefan's review

See `OWNER_REVIEW.md` for the full list. Highlights:

- No current CV PDF exists; old 2023-era CVs in `personal-portfolio` are outdated and were not shipped. `/resume` is an interim HTML resume.
- Confirm Computer Science graduation date (shown as 2022–2026), graphic design employment dates/employer (shown as "2 years"), public email `klazer220033@gmail.com`, availability wording, project roles/timeframes, and canonical domain (`NEXT_PUBLIC_SITE_URL`).

## Commands/checks executed and results

| Check | Result |
| --- | --- |
| `pnpm install --frozen-lockfile` | Completed (pnpm 12 reported ignored build scripts for esbuild/msw/sharp/unrs-resolver on Termux; not needed for site build). Later `pnpm add -D eslint@9.39.0` updated `package.json`/lockfile to pin ESLint 9 because ESLint 10 crashes `eslint-plugin-react` in `eslint-config-next`. |
| Baseline `pnpm run build` | Failed in `prebuild` (`scripts/generate-graphics-data.ts` → `sharp` android-arm64 unavailable). Underlying `next build` also fails with Turbopack on android/arm64; fixed by removing the sharp-dependent hook and using `next build --webpack`. |
| Baseline `pnpm run lint` | Failed: `next lint` removed in Next 16; fixed script to `eslint .` and migrated `eslint.config.mjs` to ESLint 9 flat exports from `eslint-config-next`. |
| `pnpm run typecheck` | Passed (exit 0). |
| `pnpm run lint` | Passed (exit 0, no warnings). |
| `pnpm run build` | Passed: compiled successfully, TypeScript passed, 14/14 static pages generated. Routes: `/`, `/projects/forma`, `/projects/nuvtra`, `/projects/photoweave`, `/resume`, `/robots.txt`, `/sitemap.xml`, static icons/manifest. |
| Production server route checks (`pnpm start`, port 3100) | 200 for `/`, all 3 case studies, `/resume`, `/sitemap.xml`, `/robots.txt`, `/manifest.json`, `/og-image.png`, `/ss/*` assets; 308 redirect for `/gallery`, `/business`, `/graphics-gallery`, `/blog`; 404 (with not-found page) for `/projects/unknown` and `/nonexistent-page`. Root `loading.tsx` was removed because it caused unknown project slugs to stream a 200 soft-404; 404 status re-verified after removal. |
| Metadata/content checks | Titles, descriptions, canonicals, OG/Twitter tags verified on home, all case studies, and resume; no leftover designer/photography/graphics copy on home; required section ids present; sitemap lists 5 URLs; Person JSON-LD present. |
| External link checks | 200 for Forma demo, all 3 GitHub repos, Forma architecture doc, Nuvtra demo, PhotoWeave demo, GitHub profile. LinkedIn returns HTTP 999 to automated requests (anti-bot; unchanged URL from old site — check manually). |
| Automated tests | None configured in this repository; no test runner exists. Project-level test suites referenced in case studies belong to the linked project repos. |

**Not performed:** real-browser visual screenshots/Lighthouse/Core Web Vitals and interactive viewport testing — Chromium/Playwright binaries are unavailable on this Android/Termux host. Responsive/accessibility checks were performed via code review/static HTML inspection; recommend a quick manual pass in Chrome/Firefox DevTools on desktop and mobile plus a keyboard-only pass before publishing.

## Known limitations or follow-up tasks

- Current CV PDF missing (owner action); `/resume` is HTML + browser print.
- No real-browser visual/Lighthouse validation on this host.
- Legacy unused dependencies remain in `package.json`; old public assets remain in `public/` (not referenced by current pages).
- LinkedIn URL returns bot-blocking 999 to curl; manually confirm.
- Canonical defaults to Vercel URL; set `NEXT_PUBLIC_SITE_URL` for a custom domain.
- Forma live demo's collaboration server/DB availability should be smoke-tested manually with a fresh account before interviews.

## How to run locally and deploy

```bash
pnpm install
pnpm dev        # http://localhost:3000 (webpack mode)
pnpm build      # production build (webpack mode)
pnpm start      # serve production build
pnpm lint
pnpm typecheck
pnpm generate-og  # only if you edit scripts/generate-og-image.mjs
```

Deploy: push to the existing Vercel-connected repository (framework preset Next.js). No environment variables are required; optionally set `NEXT_PUBLIC_SITE_URL` for a custom domain. Verify build command is `pnpm run build` (already used by Vercel via package.json).
