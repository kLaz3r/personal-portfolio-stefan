# Owner Review — Facts, Links, and Open Questions

Last reviewed: 2026-12-20. Everything shipped on the site was grounded in the current repository, public GitHub repositories under `kLaz3r`, client project repositories and briefs, live-site verification, or the old repository/CV. The items below should be confirmed or supplied by Stefan before/after publishing.

## 1. Current CV / resume PDF

- **Status:** No current CV PDF exists in this repository.
- **What exists:** The older `kLaz3r/personal-portfolio` repository contains `public/resume/CV_english.pdf` and `CV_romana.pdf`. Those files are outdated (front-end only positioning, degree listed as "Present", old projects/URLs such as `stefannasturas.live`), so they were **not** copied into this site.
- **What was shipped:** `/resume` — a printable, accessible HTML resume built only from verified facts. The navbar/footer "Resume" link points to `/resume`, which has a "Print / Save as PDF" button.
- **Action needed:** Supply a current PDF (e.g. `public/resume/CV_english.pdf`) and confirm whether the primary "Resume" link should download the PDF directly or stay on `/resume` (or offer both). Confirm the resume wording matches the CV.

## 2. Education dates

- Shipped: **Computer Science (BSc), Vasile Alecsandri University of Bacău — 2022 – 2026**.
- Source: old CV lists start date 08/10/2022; current About text says the degree was recently finished. The exact graduation/completion date is not recorded in the repo.
- Also shipped: **Accounting Technician, Colegiul Economic "Ion Ghica" Bacău — 2018 – 2022** (from the old CV).
- **Action needed:** Confirm graduation year/month and the official degree title (e.g. "Bachelor's degree in Computer Science" / "Licență, Informatică").

## 3. Experience details

- Shipped: **Freelance Web Developer — 2026**, with PrimaFresh (August – September 2026) and Logotip (December 2026) as paid client projects. Dates come from the client repositories' git history and the brief's paid-client status; no client outcomes, traffic figures, or conversion metrics are claimed.
- Shipped: **Graphic Design & Desktop Publishing — period shown as "2 years"** (current About says "two years working in graphic design and desktop publishing"; no employer names or dates exist in the repo).
- Shipped: **Independent Software Projects — 2023 – Present** (self-directed; based on public GitHub repositories from 2023 onward and project history).
- **Action needed:** Confirm the freelance role title, whether the project dates should be month-level on the CV, and the exact wording for the graphic design work (employment vs freelance, employer/client names, dates). The site's experience, resume page, and profile data all read from `src/data/profile.ts`.

## 4. Contact email and availability

- Shipped contact email: `klazer220033@gmail.com` (taken from the repository's public git commit metadata).
- Shipped availability line: "Open to full-stack roles" / "Open to full-stack opportunities".
- **Action needed:** Confirm this is the preferred public contact email (or provide another). Confirm the availability wording matches your current job search and whether you want a phone number added.

## 5. Roles and contributions on projects

- Shipped roles: Forma "Full-stack developer — sole designer and developer", Nuvtra "Full-stack developer", PhotoWeave "Frontend engineer — architecture, UI, and rendering pipeline", Logotip/PrimaFresh "Freelance web developer" (scope described per project).
- All five repositories are under `github.com/kLaz3r`. The three personal repositories are public; the two client repositories are private. Project docs do not state team size or collaborators.
- **Action needed:** Confirm each personal project was solo work (or clarify contributor credits or coursework context). Confirm Forma (repository work dated 2026-12-17 onward) and Nuvtra/PhotoWeave dates shown (`2024 – Present`, `2025 – Present`) are appropriate, and confirm the freelance client dates (PrimaFresh Aug – Sep 2026; Logotip Dec 2026) match the CV.

## 6. Live demo links

| Project | Shipped link | Verified 2026-12-20 | Notes |
| --- | --- | --- | --- |
| Forma | `https://forma-delta-six.vercel.app` | 200 | Guest board creation, collaboration server, PostgreSQL persistence, snapshots and two-browser live sync were exercised successfully on the deployed app. |
| Nuvtra | `https://nuvtra.vercel.app` | 200 | Guest read-only feed works without an account; handle-based account creation (no email) unlocks posting, DMs, notifications and Creator Studio. Demo content (posts, comments, DMs) was created for screenshots. |
| PhotoWeave | `https://photoweave.vercel.app` | 200 | No backend required; sample set, templates, customization, export and 1080×1080 JPEG download were exercised on the deployed app. |
| Logotip Website | `https://logotip-website-astro.vercel.app/` | 200 | New Astro build verified on Vercel (sitemap 19 URLs, 1,230 redirects configured). `https://www.logotip.ro/` still serves the legacy WordPress site; DNS cutover is pending client sign-off. |
| PrimaFresh Website | `https://primafresh.ro/` | 200 | Live site verified: 47 product pages, sitemap 55 URLs, search for `rosii` returns 3 products, B2B page and mobile views checked. |

Repositories verified 200: `github.com/kLaz3r/forma`, `.../forma/blob/master/docs/architecture.md`, `github.com/kLaz3r/nuvtra`, `github.com/kLaz3r/photoweave` (note: the old portfolio's `github.com/photoweave/` link was a 404 and was corrected). LinkedIn (`linkedin.com/in/stefan-nasturas/`) is unchanged from the previous site; it returns HTTP 999 to automated bots, so check it manually while logged in.

Client repositories `github.com/kLaz3r/logotip-website-astro` and `github.com/kLaz3r/primafresh-website` exist but return HTTP 404 publicly (private repositories), so the portfolio does not render source-code links for them; each client case study explains that the source is private. If either repository is made public later, add `repo` to `src/data/projects/logotip.ts` or `primafresh.ts` and remove its `sourceNote`.

## 7. Canonical domain / SEO

- Shipped canonical site URL: `https://stefannasturas.vercel.app` (`PUBLIC_SITE_URL` can override it; legacy `NEXT_PUBLIC_SITE_URL` is still accepted).
- Previous code referenced `https://stefan-nasturas.dev` (does not resolve as of 2026-12-18) and `stefannasturas.com` (did not resolve). If a custom domain is (or will be) attached, set `PUBLIC_SITE_URL` in Vercel and redeploy so canonical URLs, sitemap, robots, and Open Graph URLs update.

## 8. Project-specific notes to review

- **PhotoWeave:** Case study updated to the current repository: eight layout algorithms, 25 templates, PWA/service worker offline shell, privacy/terms pages, cross-browser Playwright projects. All screenshots are genuine captures of the deployed app (`/ss/photoweave-*.webp`), including the actual exported 1080×1080 collage (`photoweave-result.webp`).
- **Nuvtra:** Case study updated to the current repository: handle-based Better Auth accounts (synthetic internal email), read-only guest browsing, 57 route handlers, 19 tables/12 migrations, SSE notification change stream + polling, Vercel Cron scheduled publishing, PWA shell, and explicit known limitations. Screenshots are genuine captures of the deployed app with demo content created for this update (`/ss/nuvtra-*.webp`); the UI is Romanian and labelled as such.
- **Forma:** Case study updated to the current repository: Vercel Function + Postgres LISTEN/NOTIFY relay collaboration server (with Docker alternative), guest boards and guest links, email invitations/outbox, comments, reusable components, OAuth/password reset/email verification, activity log, and 9 Playwright specs. Cover and in-case-study screenshots are genuine captures from a live two-collaborator guest board on the deployed app (`/ss/forma-*.webp`), replacing the old illustrative SVG cover. The old `forma-cover.svg` remains in `public/ss/` unused.
- **Forma benchmark:** The case study quotes figures from `forma/docs/performance.md` (Android 14 tablet, Node 26, 500 elements: move commit + replica propagation ~0.16 ms; full-state encode ~10.4 ms; applying full state ~30 ms) with conditions stated. Confirm you want these included.
- **Forma repo branch:** Docs links use `master` (the actual default branch), although the README/CI mention `main`. Keep in mind if the branch is renamed.
- **Owner-supplied facts to verify:** "Two years in graphic design" background, "Bacău, Romania", languages (Romanian native, English full professional proficiency — from old CV), and the statement that the degree was recently completed.

## 9. Archived routes/content

- Removed from public navigation/IA and permanently redirected to `/`: `/graphics-gallery`, `/gallery`, `/business`, `/blog` (and subpaths). The old code is preserved in git history; all old public assets (`public/images`, `public/graphics-gallery`, `public/mockups`, etc.) remain untouched in the repository.
- Removed unused scripts/data tied to those routes (`generate-image-array.py`, `scripts/generate-graphics-data.ts`, `src/data/photos.ts`, `src/data/graphics-projects.ts`, `BLOGGING_GUIDE.md`, old translation/context/blog/component files) from the working tree; they remain in git history.
- The Astro port removed the old `next.config.ts` predev/prebuild hooks that required `sharp` (unavailable on Termux); the old `og-image.jpg` is kept but replaced by `og-image.png` in metadata.

## 10. Language / localization

- The reworked site is English-only (the old EN/RO client toggle and translations were removed with the archived routes; they remain in git history). This keeps home/case-study pages statically rendered and consistent for international job applications.
- **Action needed:** Confirm English-only is acceptable; if a Romanian version is required, decide between localized routes (e.g. `/ro`) or keeping English only.

## 11. Optional additions

- **Stefan Photo Map** (`github.com/kLaz3r/stefan-photo-map`, live at `stefan-photo-map.vercel.app`) can be added as another case study using the same content model if desired.
- **Dependency cleanup:** Unused legacy dependencies (e.g. `motion`, `react-photo-album`, `yet-another-react-lightbox`, `gray-matter`, `remark*`, `rehype*`, `highlight.js`, `shadcn`, UI libraries) remain in `package.json` to avoid lockfile churn; they are not imported by current pages and are not shipped in the page bundles. They can be pruned in a follow-up.
- **Old asset cleanup:** Old photography/design image folders remain in `public/` (not referenced by current pages). They are kept per the brief's "do not delete existing assets" rule; remove or move them later if deploy size matters.
