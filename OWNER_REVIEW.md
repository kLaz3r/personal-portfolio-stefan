# Owner Review — Facts, Links, and Open Questions

Last reviewed: 2026-12-18. Everything shipped on the site was grounded in the current repository, public GitHub repositories under `kLaz3r`, project documentation, or the old repository/CV. The items below should be confirmed or supplied by Stefan before/after publishing.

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

- Shipped: **Graphic Design & Desktop Publishing — period shown as "2 years"** (current About says "two years working in graphic design and desktop publishing"; no employer names or dates exist in the repo).
- Shipped: **Independent Software Projects — 2023 – Present** (self-directed; based on public GitHub repositories from 2023 onward and project history).
- **Action needed:** If the graphic design work was employment or freelance, provide employer/client names, exact dates, and location; if there were software internships/roles, provide role, company, dates, and outcomes. Also confirm the "Independent Software Projects" framing.

## 4. Contact email and availability

- Shipped contact email: `klazer220033@gmail.com` (taken from the repository's public git commit metadata).
- Shipped availability line: "Open to full-stack roles" / "Open to full-stack opportunities".
- **Action needed:** Confirm this is the preferred public contact email (or provide another). Confirm the availability wording matches your current job search and whether you want a phone number added.

## 5. Roles and contributions on projects

- Shipped role for all three case studies: **Full-stack developer** (PhotoWeave: "Full-stack developer (client architecture, UI, and rendering pipeline)").
- All three repositories are under `github.com/kLaz3r`. The project docs do not state team size or collaborators.
- **Action needed:** Confirm each project was solo/your own work (or clarify any team/contributor credits, coursework context, or employer ownership). In particular, confirm Forma (repository created 2026-12-17) and that Nuvtra/PhotoWeave dates shown (`2024 – Present`, `2025 – Present`) are appropriate.

## 6. Live demo links

| Project | Shipped link | Verified 2026-12-18 | Notes |
| --- | --- | --- | --- |
| Forma | `https://forma-delta-six.vercel.app` | 200 | Web app loads; collaboration server/DB must be reachable for editing flows — test with a fresh account. |
| Nuvtra | `https://nuvtra.vercel.app` | 200 | UI copy is Romanian; sign-in/demo account needed to inspect the feed. |
| PhotoWeave | `https://photoweave.vercel.app` | 200 | No backend required. |

Repositories verified 200: `github.com/kLaz3r/forma`, `.../forma/blob/master/docs/architecture.md`, `github.com/kLaz3r/nuvtra`, `github.com/kLaz3r/photoweave` (note: the old portfolio's `github.com/photoweave/` link was a 404 and was corrected). LinkedIn (`linkedin.com/in/stefan-nasturas/`) is unchanged from the previous site; it returns HTTP 999 to automated bots, so check it manually while logged in.

## 7. Canonical domain / SEO

- Shipped canonical site URL: `https://stefannasturas.vercel.app` (`NEXT_PUBLIC_SITE_URL` can override it).
- Previous code referenced `https://stefan-nasturas.dev` (does not resolve as of 2026-12-18) and `stefannasturas.com` (did not resolve). If a custom domain is (or will be) attached, set `NEXT_PUBLIC_SITE_URL` in Vercel and redeploy so canonical URLs, sitemap, robots, and Open Graph URLs update.

## 8. Project-specific notes to review

- **PhotoWeave:** The old portfolio tag "Python Backend" was inaccurate; the current repository is fully client-side (Next.js + MediaPipe + Web Worker), and the case study reflects that. Confirm the screenshots used (`/ss/photoweave-cover.jpg`, `/ss/nuvtra-signin.png` copied from repos; Forma cover is a custom SVG illustration explicitly marked as not a screenshot).
- **Nuvtra:** The feed screenshot (`/ss/nuvtra-ss.png`) is from development and shows sample notifications; its caption says so. Confirm you are comfortable showing the Romanian UI and development screenshot.
- **Forma benchmark:** The case study quotes figures from `forma/docs/performance.md` (Android 14 tablet, Node 26, 500 elements: move commit + replica propagation ~0.16 ms; full-state encode ~10.4 ms) with conditions stated. Confirm you want these included.
- **Forma repo branch:** Docs links use `master` (the actual default branch), although the README/CI mention `main`. Keep in mind if the branch is renamed.
- **Owner-supplied facts to verify:** "Two years in graphic design" background, "Bacău, Romania", languages (Romanian native, English full professional proficiency — from old CV), and the statement that the degree was recently completed.

## 9. Archived routes/content

- Removed from public navigation/IA and permanently redirected to `/`: `/graphics-gallery`, `/gallery`, `/business`, `/blog` (and subpaths). The old code is preserved in git history; all old public assets (`public/images`, `public/graphics-gallery`, `public/mockups`, etc.) remain untouched in the repository.
- Removed unused scripts/data tied to those routes (`generate-image-array.py`, `scripts/generate-graphics-data.ts`, `src/data/photos.ts`, `src/data/graphics-projects.ts`, `BLOGGING_GUIDE.md`, old translation/context/blog/component files) from the working tree; they remain in git history.
- Old `next.config.ts` predev/prebuild hooks that required `sharp` (unavailable on Termux) were removed; the old `og-image.jpg` is kept but replaced by `og-image.png` in metadata.

## 10. Language / localization

- The reworked site is English-only (the old EN/RO client toggle and translations were removed with the archived routes; they remain in git history). This keeps home/case-study pages statically rendered and consistent for international job applications.
- **Action needed:** Confirm English-only is acceptable; if a Romanian version is required, decide between localized routes (e.g. `/ro`) or keeping English only.

## 11. Optional additions

- **Stefan Photo Map** (`github.com/kLaz3r/stefan-photo-map`, live at `stefan-photo-map.vercel.app`) can be added as another case study using the same content model if desired.
- **Dependency cleanup:** Unused legacy dependencies (e.g. `motion`, `react-photo-album`, `yet-another-react-lightbox`, `gray-matter`, `remark*`, `rehype*`, `highlight.js`, `shadcn`, UI libraries) remain in `package.json` to avoid lockfile churn; they are not imported by current pages and are not shipped in the page bundles. They can be pruned in a follow-up.
- **Old asset cleanup:** Old photography/design image folders remain in `public/` (not referenced by current pages). They are kept per the brief's "do not delete existing assets" rule; remove or move them later if deploy size matters.
