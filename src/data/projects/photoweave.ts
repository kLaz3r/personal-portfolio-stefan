import type { Project } from "./types";

export const photoweave: Project = {
  slug: "photoweave",
  name: "PhotoWeave",
  tagline:
    "A private, client-side collage editor with eight layout algorithms, face-aware cropping, Web Worker rendering, offline PWA support, and print-ready export.",
  summary:
    "PhotoWeave turns a set of photos into a finished collage in the browser. Users choose from 25 templates or eight layout algorithms, tune print or digital dimensions, spacing, backgrounds, borders, shadows, face-aware cropping, and text overlays, then export full-resolution PNG, JPEG, or WebP files. All image processing and project storage stay on the device.",
  category: "personal",
  flagship: false,
  featured: true,
  order: 3,
  role: "Frontend engineer — architecture, UI, and rendering pipeline",
  timeframe: "2025 – Present",
  status: "Live demo",
  statusDetail:
    "Deployed on Vercel as a client-only Next.js app with a service worker for offline use after the first visit; no server database or environment variables are required.",
  cover: {
    src: "/ss/photoweave-cover.webp",
    alt: "PhotoWeave collage editor in the Choose a layout step with six sample photos arranged in the Magazine template, a selected-template card, and template library controls.",
    caption:
      "The PhotoWeave editor: six photos laid out with the Magazine template, with template suggestions, searchable template library, and zoom/fullscreen preview controls. Screenshot from the deployed app.",
    width: 1600,
    height: 900,
  },
  tags: [
    "Next.js 15",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "MediaPipe",
    "Web Workers",
    "OffscreenCanvas",
    "PWA",
  ],
  highlights: [
    "All image processing runs locally in the browser — photos never leave the device and no backend is required.",
    "Eight layout algorithms and 25 templates rendered through a shared Web Worker + OffscreenCanvas pipeline with main-thread fallback.",
    "Face-aware cropping with self-hosted MediaPipe, IndexedDB projects, service-worker offline support, and full-resolution print export.",
  ],
  quickFacts: [
    { label: "Type", value: "Browser-based photo collage editor (client-only)" },
    { label: "Processing", value: "100% on-device: Web Worker + OffscreenCanvas + Canvas 2D" },
    { label: "Layouts", value: "8 layout algorithms, 25 templates, face-aware cropping" },
    { label: "Backend & storage", value: "None — IndexedDB, JSON projects, self-hosted MediaPipe, offline PWA" },
  ],
  stack: [
    {
      category: "Framework & UI",
      items: [
        "Next.js 15 (App Router)",
        "React 19",
        "TypeScript",
        "Tailwind CSS 4",
        "Zustand",
        "Motion",
        "react-dropzone",
        "dnd-kit",
      ],
    },
    {
      category: "Image pipeline",
      items: [
        "HTML5 Canvas 2D",
        "Web Workers",
        "OffscreenCanvas",
        "MediaPipe Tasks Vision",
        "ImageBitmap",
        "WebP previews",
      ],
    },
    {
      category: "Persistence & offline",
      items: [
        "IndexedDB",
        "JSON project import/export",
        "localStorage preferences",
        "Service Worker app shell",
      ],
    },
    {
      category: "Testing & tooling",
      items: [
        "Vitest",
        "Playwright (Chromium, Firefox, WebKit)",
        "ESLint",
        "Prettier",
        "GitHub Actions + CodeQL",
        "pnpm",
      ],
    },
  ],
  links: {
    live: "https://photoweave.vercel.app",
    repo: "https://github.com/kLaz3r/photoweave",
  },
  sections: [
    {
      id: "context",
      eyebrow: "01 — Context",
      title: "The problem: collage tools that respect your photos",
      blocks: [
        {
          type: "paragraphs",
          paragraphs: [
            "Most online collage makers upload photos to a server to render them. That is unnecessary for an editor whose core work — layout, cropping, compositing, and encoding — can run entirely in the browser, and it creates privacy and operating-cost overhead for a simple creative task.",
            "PhotoWeave explores the opposite model: a collage editor where photos never leave the device. The challenge is to make heavy image work feel responsive on real hardware while still producing full-resolution, print-ready output — and to keep the app usable offline once loaded.",
          ],
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/photoweave-home.webp",
              alt: "PhotoWeave landing page with the headline 'Your memories. One beautiful collage.', calls to action, privacy badges, and a six-photo collage preview.",
              caption:
                "The landing page explains the local-first model immediately and links into the editor; the hero preview is a live collage built from sample photos.",
              width: 1600,
              height: 900,
            },
          ],
        },
      ],
    },
    {
      id: "scope",
      eyebrow: "02 — Goals & scope",
      title: "What the editor needed to do",
      blocks: [
        {
          type: "cards",
          cards: [
            {
              title: "Editor workflow & layouts",
              body: "Drag-and-drop upload, 25 templates across seven categories, eight layout algorithms (masonry, grid, scattered, centered, spiral, scrapbook, editorial, heart), print or digital dimensions in pixels, millimetres, or inches with DPI, spacing, background colour and texture, borders, corner radius, shadows, per-image crop and rotation, captions, text overlays, undo/redo, and drag reordering.",
            },
            {
              title: "Face-aware cropping",
              body: "Detect faces once per image with MediaPipe and pass face boxes into the collage layout so crops keep people centred when the option is enabled. The detector is loaded on demand and only requires WebGL.",
            },
            {
              title: "Preview and export",
              body: "Fast WebP previews capped at a 500 px edge; full-resolution exports to PNG, JPEG, or WebP with export presets (social media, phone wallpaper, A4/A3 print, 4×6, 8×10, custom dimensions), quality control, progress reporting, and cancellation.",
            },
            {
              title: "Local-first projects & offline",
              body: "Save and reload the current project in IndexedDB or export/import it as a JSON file with embedded photos; keep template favourites, recents, style presets, and theme in localStorage; cache the app shell with a service worker so the editor keeps working offline.",
            },
            {
              title: "Not part of this version",
              body: "There are no accounts, cloud sync, collaboration, or server-side storage. Clearing browser storage removes the IndexedDB copy unless the project was exported as JSON.",
            },
          ],
        },
      ],
    },
    {
      id: "solution",
      eyebrow: "03 — Solution",
      title: "From photo roll to printable collage",
      blocks: [
        {
          type: "paragraphs",
          paragraphs: [
            "The landing page explains the product and links into the /collage editor. There, a user drops in photos or loads a six-photo sample set, then moves through four guided steps: upload, choose a layout, customize, and export. The live preview updates while adjusting spacing, background, texture, borders, radius, shadows, text overlays, and individual crops.",
            "Because fallback paths matter, the same rendering pipeline produces both the small preview and the full-resolution export. When OffscreenCanvas is available, rendering runs in a Web Worker and reports progress back to the UI; otherwise the work falls back to the main thread without changing the output logic.",
            "Projects stay local. The user can save the current state to IndexedDB or download a JSON project file and import it later; exported images are encoded client-side and downloaded directly from the browser. After the first production visit, a service worker caches the app shell and runtime assets for offline use.",
          ],
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/photoweave-upload.webp",
              alt: "PhotoWeave editor upload step showing six loaded sample photos in a preview grid and controls for adding more photos, sorting, or clearing them.",
              caption:
                "Step 1 — Upload photos: images are decoded and downscaled locally, tracked as ImageBitmaps, and can be reordered, sorted by date, shuffled, or removed.",
              width: 1600,
              height: 900,
            },
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "flow",
            id: "photoweave-flow",
            title: "Preview and export pipeline",
            caption:
              "Simplified rendering workflow shared by previews and full-resolution exports.",
            summary:
              "Uploaded photos are decoded and, when enabled, analysed once for face boxes on the main thread. The layout algorithm places image blocks and the canvas pipeline composites background, crops, shadows, borders, and text. Rendering runs in a worker with OffscreenCanvas when available, falling back to the main thread; previews cap the edge at 500 px, exports render at full resolution, and output is encoded as PNG, JPEG, or WebP.",
            steps: [
              {
                label: "Upload and decode",
                detail:
                  "react-dropzone accepts images, upload utilities validate files, and decoded ImageBitmaps are downscaled and tracked so they can be closed when removed.",
              },
              {
                label: "Detect faces once",
                detail:
                  "MediaPipe runs on the main thread (WebGL) and returns face boxes that are cached per image and evicted when the photo is removed.",
              },
              {
                label: "Configure and lay out",
                detail:
                  "The selected template or algorithm (masonry, grid, scattered, centered, spiral, scrapbook, editorial, heart) packs image blocks using the chosen dimensions, spacing, and face-aware crop data.",
              },
              {
                label: "Render preview or export",
                detail:
                  "The collage is composited onto a canvas: background, texture, cropped/rotated images, borders, shadows, and text overlays. Previews use a 500 px max edge and WebP; exports render at full resolution with progress and AbortSignal cancellation.",
              },
              {
                label: "Save or download",
                detail:
                  "The browser downloads the encoded image, or the project is stored in IndexedDB / exported as JSON with embedded photos. The service worker serves the app shell when offline.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "architecture",
      eyebrow: "04 — Architecture",
      title: "Everything runs in the browser",
      blocks: [
        {
          type: "diagram",
          diagram: {
            kind: "architecture",
            id: "photoweave-architecture",
            title: "System architecture",
            caption:
              "Simplified client-side architecture: Next.js pages and React editor on the main thread, a Web Worker for canvas rendering, browser storage, a service worker for offline use, and self-hosted MediaPipe assets.",
            summary:
              "There is no application server, API, or database. The Next.js app serves pages and static assets; the browser performs face detection on the main thread, renders collages in a Web Worker with OffscreenCanvas (or main-thread fallback), stores projects in IndexedDB or JSON files, and caches the app shell in a service worker. MediaPipe runtime files, WASM loaders, and the face model are self-hosted under public/mediapipe, so no third-party CDN requests are made.",
            columns: [
              {
                title: "Main thread",
                subtitle: "Next.js + React UI",
                nodes: [
                  {
                    title: "Next.js App Router pages",
                    detail: "Landing, /collage editor, /about, /privacy, /terms",
                  },
                  {
                    title: "Editor state",
                    detail:
                      "useCollage orchestrates useImageLoader, usePreviewRenderer, useCollageExport, useUndoRedo, useFaceDetector and template preferences",
                  },
                  {
                    title: "Upload + face detection",
                    detail:
                      "react-dropzone validation; lazy-loaded MediaPipe face detector on WebGL",
                  },
                  {
                    title: "Local persistence",
                    detail:
                      "IndexedDB project store and JSON import/export with embedded photos",
                  },
                ],
              },
              {
                title: "Rendering",
                subtitle: "Same pipeline for preview + export",
                nodes: [
                  {
                    title: "Web Worker",
                    detail:
                      "collage-worker.ts renders with OffscreenCanvas; reports progress and supports cancellation",
                  },
                  {
                    title: "Main-thread fallback",
                    detail:
                      "Used when OffscreenCanvas or worker creation is unavailable",
                  },
                  {
                    title: "Collage engine",
                    detail:
                      "Layout algorithms, template layouts, face crops, borders, shadows, text overlays, encoding",
                  },
                ],
              },
              {
                title: "Static assets & storage",
                nodes: [
                  {
                    title: "IndexedDB",
                    detail: "Database photoweave-local (v1), store projects, key current",
                  },
                  {
                    title: "Service worker",
                    detail:
                      "public/sw.js precaches the app shell and caches static runtime assets for offline use",
                  },
                  {
                    title: "Self-hosted MediaPipe",
                    detail:
                      "public/mediapipe contains runtime, WASM loaders, and the face model",
                  },
                  {
                    title: "Vercel static hosting",
                    detail: "No env vars, API routes, or database required",
                  },
                ],
              },
            ],
            flows: [
              "Worker messages: main thread sends images/config/face boxes to the collage worker and receives progress events and the finished ImageBitmap.",
              "Fallback: when OffscreenCanvas or Worker creation is unavailable, the same generator runs on the main thread.",
              "Assets: the MediaPipe runtime, WASM loaders, and model are served from the same origin under /mediapipe — no third-party CDN.",
              "Offline: the service worker serves cached app-shell routes and static assets after the first visit; project photos stay in IndexedDB or user-downloaded JSON files.",
            ],
          },
        },
      ],
    },
    {
      id: "decisions",
      eyebrow: "05 — Technical decisions",
      title: "Choices and trade-offs",
      blocks: [
        {
          type: "cards",
          cards: [
            {
              title: "Client-side processing over a server backend",
              body: "Keeping images on the device removes upload privacy concerns, server compute costs, and infrastructure entirely. The trade-off is that performance and memory limits depend on the visitor's device, and projects do not sync across devices.",
            },
            {
              title: "Web Worker + OffscreenCanvas with a main-thread fallback",
              body: "The rendering worker keeps the editor responsive during full-resolution exports and enables progress events and cancellation through AbortSignal. ImageBitmaps are copied rather than transferred because the preview still needs them. The main-thread fallback preserves compatibility when OffscreenCanvas is missing.",
            },
            {
              title: "Eight layout algorithms behind a template layer",
              body: "Templates are declarative presets composed on top of reusable packing algorithms (masonry, grid, scattered, centered, spiral, scrapbook, editorial, heart). That keeps the layout code small and testable while supporting social-media sizes, print sizes, and occasion presets without one-off rendering code per template.",
            },
            {
              title: "Self-hosted MediaPipe runtime and model",
              body: "Serving the detector runtime, WASM loaders, and model from /mediapipe avoids third-party CDN requests and keeps the privacy claim complete. The cost is a larger static asset footprint and a WebGL requirement for face detection; the detector loads only on demand.",
            },
            {
              title: "One pipeline for previews and exports",
              body: "Preview and export share the collage generator; previews simply cap the maximum edge at 500 px and encode WebP for speed, while exports render at the selected dimensions and DPI. Sharing the code path keeps what users preview aligned with what they download.",
            },
            {
              title: "Local-only project persistence and offline shell",
              body: "IndexedDB gives one-click local saving and JSON project files give portable backups with embedded photos; a service worker caches the app shell so the editor opens offline. This matches the privacy model but means storage is per-browser and must be cleared when photos are removed.",
            },
            {
              title: "Explicit ImageBitmap lifecycle",
              body: "Decoded bitmaps are tracked and closed as soon as they are dropped from current state and undo/redo history; face boxes are cached and evicted when photos are removed. This is necessary because browser memory is the main constraint in a long editing session.",
            },
          ],
        },
      ],
    },
    {
      id: "implementation",
      eyebrow: "06 — Implementation",
      title: "Selected implementation details",
      blocks: [
        {
          type: "bullets",
          items: [
            "Layouts live in src/lib/collage/layouts (masonry, grid, scattered, centered, spiral, scrapbook, editorial, heart) and are unit-tested independently of the DOM; template definitions and template layouts are tested separately.",
            "The worker bridge obtains face boxes on the main thread before dispatching to the worker, maps worker progress into a combined 0–100% scale, and rejects with an AbortError when cancelled.",
            "Upload handling validates type, size, and count before decoding; text overlays, shadows, borders, colour utilities, image transforms, and export options are separate modules so the generator stays readable.",
            "Keyboard shortcuts are centralised in src/lib/keyboard.ts with unit tests; deterministic template layouts, project-store sanitisation, upload utilities, and export filename sanitisation are also tested.",
            "The editor is progressively enhanced with a production service worker and dedicated /about, /privacy, and /terms routes, and CI runs Chromium, Firefox, and WebKit Playwright projects to catch OffscreenCanvas and createImageBitmap differences.",
          ],
        },
        {
          type: "code",
          filename: "src/lib/collage/worker-bridge.ts",
          language: "ts",
          caption:
            "Worker dispatch (excerpt): MediaPipe runs on the main thread first, then rendering is sent to an OffscreenCanvas worker when available, with a transparent main-thread fallback.",
          code: `const withFaces = needsFaces(config);
// MediaPipe can only run on the main thread, so detect faces up front and
// hand the boxes to the worker (or use them directly in the fallback path).
const knownFaces = await prepareFaces(images, config, onFaceProgress, signal);
if (signal?.aborted) throw abortError();

// Check for OffscreenCanvas support
if (typeof OffscreenCanvas === "undefined") {
  return generateOnMainThread(images, config, onProgress, knownFaces, signal);
}

const worker = createWorker();
if (!worker) {
  // Worker creation failed — fallback to main thread
  return generateOnMainThread(images, config, onProgress, knownFaces, signal);
}

// Otherwise send images, config, and known face boxes to the worker;
// resolve with the rendered ImageBitmap or reject on abort/error.`,
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/photoweave-customize.webp",
              alt: "PhotoWeave Customize step showing the Magazine collage preview with cream background, rounded white borders, spacing controls, background colour input, and style options.",
              caption:
                "Step 3 — Customize: the same collage after increasing spacing, changing the background to #F4EFE6, and adding rounded borders; every change re-renders through the worker preview pipeline.",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/photoweave-export.webp",
              alt: "PhotoWeave Export step showing export presets for social media, phone wallpaper, A4 and A3 printing, 4×6 and 8×10 photos, custom dimensions, and the selected Social media 1080 × 1080 px preset.",
              caption:
                "Step 4 — Export: presets set exact output dimensions and DPI, with JPEG/PNG/WebP output, quality control, filename, and estimated file size.",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/photoweave-result.webp",
              alt: "Final exported PhotoWeave collage: a 1080 by 1080 image with six photos arranged in the Magazine layout on a cream background with rounded white borders.",
              caption:
                "The actual 1080 × 1080 JPEG downloaded from the deployed app in the previous step — the full-resolution client-side export, not a mockup.",
              width: 1080,
              height: 1080,
            },
          ],
        },
      ],
    },
    {
      id: "data-model",
      eyebrow: "07 — Data model & storage",
      title: "No database, explicit local data",
      blocks: [
        {
          type: "paragraphs",
          paragraphs: [
            "Because there is no backend, the data model is the local project format and browser storage. The project store normalizes stored config against defaults, sanitizes export filenames, and keeps only valid field types when loading older or imported data.",
          ],
        },
        {
          type: "table",
          caption:
            "Client-side storage surfaces and what each one holds.",
          headers: ["Storage", "Contents", "Notes"],
          rows: [
            [
              "IndexedDB: photoweave-local (v1), store projects, key current",
              "Current project: version, savedAt, CollageConfig, and images with Blob data, rotation, crop, and caption",
              "Explicit save/load; photos never leave the device",
            ],
            [
              "Exported JSON project file",
              "Same project structure with photos embedded as base64",
              "Portable backup; can be imported back into the editor",
            ],
            [
              "localStorage",
              "Template favourites, recent templates, style presets, theme preference",
              "Small UI preferences only",
            ],
            [
              "Service Worker Cache Storage",
              "App shell routes and static runtime assets (JS, CSS, fonts, images, WASM, model files)",
              "Offline fallback; API data is not cached because there is no API",
            ],
            [
              "Canvas / MediaPipe",
              "Decoded ImageBitmaps, cached face boxes, runtime and model files",
              "Cleaned up when photos leave state or history; MediaPipe assets self-hosted",
            ],
          ],
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/photoweave-privacy.webp",
              alt: "PhotoWeave privacy section titled 'Your photos stay yours.' with badges for no photo uploads, no account required, and no photo history stored, beside an on-device workspace diagram.",
              caption:
                "Privacy is presented as part of the product: photos are decoded, cropped, and rendered inside the browser with no uploads or account.",
              width: 1600,
              height: 900,
            },
          ],
        },
      ],
    },
    {
      id: "quality",
      eyebrow: "08 — Quality & privacy",
      title: "Verification and safeguards",
      blocks: [
        {
          type: "cards",
          cards: [
            {
              title: "Testing strategy",
              body: "Eight Vitest unit test files cover export options, layout algorithms, the IndexedDB project store, template layouts and preferences, upload utilities, general collage utilities, and keyboard shortcuts. Two Playwright specs exercise the collage workflow and robustness cases, with dedicated Chromium, Firefox, and WebKit projects in CI.",
            },
            {
              title: "Error handling",
              body: "Worker errors and main-thread failures reject the render promise; AbortSignal cancels in-flight renders and terminates the worker; upload validation reports invalid files before decoding; stored configs are normalized with safe defaults; error and not-found boundaries cover routes.",
            },
            {
              title: "Privacy",
              body: "Photos are processed and stored locally; there are no uploads, analytics of image content, or server API routes. The MediaPipe runtime, WASM loaders, and model are self-hosted so face detection does not call a third-party CDN, and dedicated privacy and terms pages explain the local data model.",
            },
            {
              title: "Performance",
              body: "Previews are capped at a 500 px edge and encoded as WebP; full-resolution rendering runs off the main thread when supported; progress events keep the UI informed; memory is managed by closing ImageBitmaps and evicting face boxes when photos are removed; heavy editor steps after upload and crop load on demand.",
            },
            {
              title: "Static checks & supply chain",
              body: "TypeScript strict mode and ESLint run through pnpm check with the ESLint CLI; CI runs production dependency audit, lint/typecheck, unit tests, build, and cross-browser E2E tests, with CodeQL and Dependabot configured on the repository.",
            },
          ],
        },
      ],
    },
    {
      id: "results",
      eyebrow: "09 — Results & lessons",
      title: "Outcome and next steps",
      blocks: [
        {
          type: "bullets",
          items: [
            "Delivered a complete browser-only collage editor with 25 templates across eight layout algorithms, face-aware cropping, borders, shadows, backgrounds, textures, text overlays, local project persistence (IndexedDB and JSON import/export), offline PWA support, and full-resolution PNG/JPEG/WebP export — with no backend, database, or environment variables.",
            "Verified the output end to end in the deployed app: six sample photos were laid out, restyled, exported at 1080 × 1080 with the Social media preset, and downloaded entirely client-side.",
            "Split image processing, rendering, project persistence, and keyboard handling into pure modules exercised by unit tests without a real browser DOM or network, and added cross-browser Playwright coverage for rendering APIs that differ between engines.",
          ],
        },
        {
          type: "cards",
          cards: [
            {
              title: "What I learned",
              body: "Off-main-thread image work changes the feel of a creative tool. Designing around capability detection (OffscreenCanvas, Worker, WebGL) and a shared render path made the app resilient without duplicating logic, while explicit ImageBitmap cleanup prevented memory growth across edits.",
            },
            {
              title: "What I would improve next",
              body: "Add visual regression tests for rendered layouts, add an automated accessibility audit for the editor controls, explore more face-detection edge cases (group photos, rotated images), and consider an optional encrypted or self-hosted sync path while keeping local-only as the default.",
            },
          ],
        },
      ],
    },
  ],
};
