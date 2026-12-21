# Portfolio Update — Implementation Handoff

Date: 2026-12-20

## Summary

Updated the portfolio to present **five projects** in two clearly separated groups while keeping the existing visual identity, static generation, and reusable case-study renderer. The Astro port preserves these changes in `.astro` components and pages.

- **Personal Projects** (in order): Forma (flagship, large featured card), Nuvtra, PhotoWeave.
- **Client Work** (separate panel, "Paid Client Project" labels): Logotip Website, PrimaFresh Website.

No case-study routes were rebuilt from scratch; the existing `/projects/[slug]` template renders all five slugs from typed data.

## What changed

### Content model

- `src/data/projects/types.ts`
  - Added `category: "personal" | "client"`, `flagship?`, `highlights?`, `links.liveLabel?`, `links.sourceNote?`, and `ImageAsset.half?` (for side-by-side mobile screenshots).
- `src/data/projects/index.ts`
  - Registered `logotip` and `primafresh`.
  - Added `personalProjects`, `clientProjects`, `flagshipProject`, `otherPersonalProjects`, `getProjectCategoryLabel`, `getLiveLinkLabel`.
- Added `src/data/projects/logotip.ts` and `src/data/projects/primafresh.ts`.
- Updated `forma.ts`, `nuvtra.ts`, and `photoweave.ts` against the current repositories and deployed apps (features, counts, architecture, decisions, testing, screenshots).
- `src/data/profile.ts`: Hero description, About copy, Technical Toolkit (Astro, PWA, SSE, Postgres LISTEN/NOTIFY, Content Collections, axe, SEO), and Experience (new paid freelance client work entry for 2026; independent projects entry updated to 57 Nuvtra route handlers and PhotoWeave).

### Presentation

- `src/components/home/ProjectsSection.astro`: two subsections with distinct headings; flagship Forma card; Nuvtra/PhotoWeave cards; separate Client Work panel with paid-client framing.
- `src/components/ProjectCard.astro`: new `flagship` variant (full 16:9 cover, quick-facts strip, engineering highlights) and category/timeframe badges; live link labels differ for client work ("Visit website").
- `src/pages/projects/[slug].astro`: category label, live-link label override, private-source note, and client-specific CTA labels.
- `src/components/CaseStudySectionView.astro`: supports two-column pairs for mobile screenshots.
- `src/components/home/HeroSection.astro`: primary CTA is now **View Resume**, secondary **Contact me**, with "View projects" as a tertiary link.
- `src/pages/resume.astro`: updated summary, project category labels, conditional live/repo links, private-source note.
- `src/pages/index.astro` and `src/layouts/Layout.astro`: metadata/JSON-LD updated for full-stack products + client websites + Astro.

### Screenshots (all genuine captures, optimized to WebP in `public/ss/`)

| Project | Files | Captured from |
| --- | --- | --- |
| Forma | `forma-cover.webp`, `forma-board.webp`, `forma-landing.webp`, `forma-share.webp`, `forma-history.webp`, `forma-export.webp` | `https://forma-delta-six.vercel.app` — live two-collaborator guest board ("Product launch planning", Stefan + Maya) created for screenshots |
| Nuvtra | `nuvtra-cover.webp`, `nuvtra-feed.webp`, `nuvtra-profile.webp`, `nuvtra-creator.webp`, `nuvtra-messages.webp`, `nuvtra-notifications.webp`, `nuvtra-post.webp`, `nuvtra-guest.webp`, `nuvtra-search.webp` | `https://nuvtra.vercel.app` — demo accounts/content created on the live deployment for screenshots (credentials not stored in this repo) |
| PhotoWeave | `photoweave-cover.webp`, `photoweave-home.webp`, `photoweave-upload.webp`, `photoweave-customize.webp`, `photoweave-export.webp`, `photoweave-privacy.webp`, `photoweave-result.webp` | `https://photoweave.vercel.app` — sample photo set, Magazine template, custom styling, and actual downloaded 1080×1080 JPEG export |
| Logotip Website | `logotip-cover.webp`, `logotip-services.webp`, `logotip-service.webp`, `logotip-portfolio.webp`, `logotip-contact.webp`, `logotip-mobile-home.webp`, `logotip-mobile-service.webp` | `https://logotip-website-astro.vercel.app/` (new Astro deployment; `www.logotip.ro` still serves legacy WordPress) |
| PrimaFresh Website | `primafresh-cover.webp`, `primafresh-catalog.webp`, `primafresh-product.webp`, `primafresh-b2b.webp`, `primafresh-search.webp`, `primafresh-mobile-home.webp`, `primafresh-mobile-catalog.webp` | `https://primafresh.ro/` |

Old assets in `public/ss/` (including the illustrative `forma-cover.svg`, old Nuvtra/PhotoWeave screenshots) remain in place but are no longer referenced.

## Verification performed (2026-12-20; re-verified after Astro port 2026-12-21)

| Check | Result |
| --- | --- |
| `pnpm typecheck` | Passed (`astro check`: 0 errors, 0 warnings) |
| `pnpm lint` | Passed (no warnings) |
| `pnpm build` | Passed — 8 pages + 5 project slugs generated via `getStaticPaths` into `dist/` |
| Astro preview (`pnpm preview --port 4329`) | `/`, all five `/projects/[slug]`, `/resume`, `/sitemap.xml`, `/robots.txt` return 200; `/projects/unknown` returns 404 |
| Homepage checks | Client Work section present; Forma flagship + Nuvtra + PhotoWeave + Logotip + PrimaFresh present in expected order; two "Paid Client Project" labels |
| Metadata | Unique title + meta description + canonical + OG image on every case study |
| Sitemap | 7 URLs: home, resume, and the five case studies |
| Previous/next navigation | Verified chain: Forma ↔ Nuvtra ↔ PhotoWeave ↔ Logotip Website ↔ PrimaFresh Website, with "Back to all projects" |
| Images | All visible images load on home, all five case studies, and resume at 1440 px and 390 px; no horizontal overflow; mobile screenshots pair correctly |
| External links (GET) | Forma demo, Nuvtra demo, PhotoWeave demo, Logotip Vercel deployment, PrimaFresh live site, GitHub profile, three public project repos, Forma architecture doc all return 200. LinkedIn returns 999 to bots (unchanged; check manually while logged in) |
| Keyboard | First Tab reaches "Skip to main content"; tab order proceeds through nav, resume, hero CTAs |
| Live app smoke tests | Forma: guest board creation, token minting, live sync across two browsers, comments, history snapshots. Nuvtra: guest browsing, handle signup/signin, posts with images, likes, comments, follow, DMs, notifications, Creator Studio. PhotoWeave: sample photos, template switch, customize, export download. Logotip: pages 200, sitemap 19 URLs. PrimaFresh: pages 200, sitemap 55 URLs, search `rosii` returns 3 products |

## Open items / notes

1. **Logotip domain cutover:** `https://www.logotip.ro/` still serves the legacy WordPress site (and an old PHP warning). The new Astro build is verified at `https://logotip-website-astro.vercel.app/` and marked noindex on the Vercel host. Update `links.live` in `src/data/projects/logotip.ts` and remove the statusDetail note when DNS is switched.
2. **Private client repositories:** `github.com/kLaz3r/logotip-website-astro` and `github.com/kLaz3r/primafresh-website` exist locally/remotely but return 404 publicly. The portfolio therefore shows a private-source note instead of broken repo links. Add `links.repo` if either repo is made public.
3. **Nuvtra live demo data:** demo handles `stefan_nasturas` and `maya_demo` with posts, comments, likes, a follow, and DMs now exist on the live Neon database for screenshots. They can be removed or kept as demo content; credentials are not stored in the repository.
4. **Prior owner-review items still open:** current CV PDF (not supplied), exact graphic-design employment dates/employer wording, availability wording, canonical domain override via `PUBLIC_SITE_URL`. See `OWNER_REVIEW.md`.
5. **Visual spot-check:** automated screenshots were taken in headless Chromium on Linux. A quick manual pass in desktop Chrome/Firefox and a real phone is still recommended before publishing.
