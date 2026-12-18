import type { Project } from "./types";

export const photoweave: Project = {
  slug: "photoweave",
  name: "PhotoWeave",
  tagline:
    "A private, client-side collage editor with layout algorithms, face-aware cropping, Web Worker rendering, and print-ready export.",
  summary:
    "PhotoWeave turns a set of photos into a finished collage in the browser. Users choose layouts, dimensions, spacing, backgrounds, shadows, face-aware cropping, and text overlays, then export full-resolution PNG, JPEG, or WebP files. All image processing and project storage stay on the device.",
  featured: true,
  order: 3,
  role: "Full-stack developer (client architecture, UI, and rendering pipeline)",
  timeframe: "2025 – Present",
  status: "Live demo",
  statusDetail:
    "Deployed on Vercel as a static-friendly Next.js app with no server database or environment variables required.",
  cover: {
    src: "/ss/photoweave-cover.jpg",
    alt: "PhotoWeave landing page with the headline 'Your memories. One beautiful collage.' beside a six-photo grid collage preview.",
    caption:
      "PhotoWeave landing page and collage preview — screenshot from the project repository.",
    width: 1400,
    height: 735,
  },
  tags: [
    "Next.js 15",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "MediaPipe",
    "Web Workers",
    "OffscreenCanvas",
  ],
  quickFacts: [
    { label: "Type", value: "Client-side creative web application" },
    { label: "Processing", value: "100% in the browser (Web Worker + Canvas 2D)" },
    { label: "Backend", value: "None — no database, uploads, or required env vars" },
    { label: "Export formats", value: "PNG, JPEG, WebP" },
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
      category: "Persistence",
      items: ["IndexedDB", "JSON project import/export", "localStorage preferences"],
    },
    {
      category: "Testing & tooling",
      items: ["Vitest", "Playwright", "ESLint", "Prettier", "pnpm"],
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
            "PhotoWeave explores the opposite model: a collage editor where photos never leave the device. The challenge is to make heavy image work feel responsive on real hardware while still producing full-resolution, print-ready output.",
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
              title: "Editor workflow",
              body: "Drag-and-drop upload, five layout algorithms (masonry, grid, scattered, centered, spiral), templates, print or digital dimensions in pixels or millimetres with DPI, spacing, background colour, shadows, per-image crop and rotation, text overlays, undo/redo, and drag reordering.",
            },
            {
              title: "Face-aware cropping",
              body: "Detect faces once per image with MediaPipe and pass face boxes into the collage layout so crops keep people centred when the option is enabled.",
            },
            {
              title: "Preview and export",
              body: "Fast WebP previews capped at a 500 px edge, and full-resolution exports to PNG, JPEG, or WebP with progress reporting and cancellation.",
            },
            {
              title: "Local-first projects",
              body: "Save and reload the current project in IndexedDB or export/import it as a JSON file with embedded photos; keep template favourites, recents, style presets, and theme in localStorage.",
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
            "The landing page explains the product and links into the /collage editor. There, a user drops in photos, picks a layout and output size, and sees a live preview while adjusting spacing, background, borders, shadows, text overlays, and individual crops.",
            "Because fallback paths matter, the same rendering pipeline produces both the small preview and the full-resolution export. When OffscreenCanvas is available, rendering runs in a Web Worker and reports progress back to the UI; otherwise the work falls back to the main thread without changing the output logic.",
            "Projects stay local. The user can save the current state to IndexedDB or download a JSON project file and import it later; exported images are encoded client-side and downloaded directly from the browser.",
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
              "Uploaded photos are decoded and, when enabled, analysed once for face boxes on the main thread. The layout algorithm places image blocks and the canvas pipeline composites background, crops, shadows, and text. Rendering runs in a worker with OffscreenCanvas when available, falling back to the main thread; previews cap the edge at 500 px, exports render at full resolution and return a downloadable PNG, JPEG, or WebP.",
            steps: [
              {
                label: "Upload and decode",
                detail:
                  "react-dropzone accepts images, upload utilities validate files, and decoded ImageBitmaps are tracked so they can be closed when removed.",
              },
              {
                label: "Detect faces once",
                detail:
                  "MediaPipe runs on the main thread (WebGL) and returns face boxes that are cached per image and evicted when the photo is removed.",
              },
              {
                label: "Configure and lay out",
                detail:
                  "The selected algorithm (masonry, grid, scattered, centered, or spiral) packs image blocks using the chosen dimensions, spacing, and face-aware crop data.",
              },
              {
                label: "Render preview or export",
                detail:
                  "The collage is composited onto a canvas: background, cropped/rotated images, shadows, and text overlays. Previews use a 500 px max edge and WebP; exports render at full resolution with progress and AbortSignal cancellation.",
              },
              {
                label: "Save or download",
                detail:
                  "The browser downloads the encoded image, or the project is stored in IndexedDB / exported as JSON with embedded photos.",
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
              "Simplified client-side architecture: Next.js pages and React editor on the main thread, a Web Worker for canvas rendering, browser storage, and self-hosted MediaPipe assets.",
            summary:
              "There is no application server, API, or database. The Next.js app serves pages and static assets; the browser performs face detection on the main thread, renders collages in a Web Worker with OffscreenCanvas (or main-thread fallback), and stores projects in IndexedDB or JSON files. MediaPipe runtime files, WASM loaders, and the face model are self-hosted under public/mediapipe, so no third-party CDN requests are made.",
            columns: [
              {
                title: "Main thread",
                subtitle: "Next.js + React UI",
                nodes: [
                  {
                    title: "Next.js App Router pages",
                    detail: "Landing, /collage editor, /about",
                  },
                  {
                    title: "Editor state",
                    detail:
                      "useCollage, useUndoRedo, Zustand theme, template preferences in localStorage",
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
                      "Layout algorithms, block packing, face crops, borders, shadows, text overlays, encoding",
                  },
                ],
              },
              {
                title: "Static assets & storage",
                nodes: [
                  {
                    title: "IndexedDB",
                    detail: "Database photoweave-local, store projects, current project",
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
              "Storage: photos and project state stay in IndexedDB or in user-downloaded JSON files; exported images are downloaded directly from the browser.",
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
              title: "Self-hosted MediaPipe runtime and model",
              body: "Serving the detector runtime, WASM loaders, and model from /mediapipe avoids third-party CDN requests and keeps the privacy claim complete. The cost is a larger static asset footprint and a WebGL requirement for face detection.",
            },
            {
              title: "One pipeline for previews and exports",
              body: "Preview and export share the collage generator; previews simply cap the maximum edge at 500 px and encode WebP for speed, while exports render at full resolution. Sharing the code path keeps what users preview aligned with what they download.",
            },
            {
              title: "Local-only project persistence",
              body: "IndexedDB gives one-click local saving and JSON project files give portable backups with embedded photos. This matches the privacy model but means storage is per-browser and must be cleared when photos are removed.",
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
            "Layouts live in src/lib/collage/layouts (masonry, grid, scattered, centered, spiral) and are unit-tested independently of the DOM.",
            "The worker bridge obtains face boxes on the main thread before dispatching to the worker, maps worker progress into a combined 0–100% scale, and rejects with an AbortError when cancelled.",
            "Upload handling validates type, size, and count before decoding; text overlays, shadows, borders, and colour utilities are separate modules so the generator stays readable.",
            "Keyboard shortcuts are centralised in src/lib/keyboard.ts with unit tests; deterministic template layouts and export filename sanitisation are also tested.",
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
              "Canvas / MediaPipe",
              "Decoded ImageBitmaps, cached face boxes, runtime and model files",
              "Cleaned up when photos leave state or history; MediaPipe assets self-hosted",
            ],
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
              body: "Eight Vitest unit test files cover export options, layout algorithms, the IndexedDB project store, template layouts and preferences, upload utilities, general collage utilities, and keyboard shortcuts. A Playwright spec exercises the collage workflow end to end.",
            },
            {
              title: "Error handling",
              body: "Worker errors and main-thread failures reject the render promise; AbortSignal cancels in-flight renders and terminates the worker; upload validation reports invalid files before decoding; stored configs are normalized with safe defaults.",
            },
            {
              title: "Privacy",
              body: "Photos are processed and stored locally; there are no uploads, analytics of image content, or server API routes. The MediaPipe runtime, WASM loaders, and model are self-hosted so face detection does not call a third-party CDN.",
            },
            {
              title: "Performance",
              body: "Previews are capped at a 500 px edge and encoded as WebP; full-resolution rendering runs off the main thread when supported; progress events keep the UI informed; memory is managed by closing ImageBitmaps and evicting face boxes when photos are removed.",
            },
            {
              title: "Type and lint checks",
              body: "The project uses TypeScript and runs lint plus typecheck via pnpm check. The README notes that next lint is deprecated in newer Next.js versions and scripts can be migrated to the ESLint CLI when upgrading.",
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
            "Delivered a complete browser-only collage editor with five layout algorithms, face-aware cropping, text overlays, local project persistence (IndexedDB and JSON import/export), and full-resolution PNG/JPEG/WebP export — with no backend, database, or environment variables.",
            "Verified that image processing, project persistence, and storage can be split into pure modules that unit tests exercise without a real browser DOM or network.",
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
              body: "Add visual regression tests for rendered layouts, migrate the deprecated lint script to the ESLint CLI, add an automated accessibility audit for the editor controls, and explore an optional encrypted or self-hosted sync path while keeping local-only as the default.",
            },
          ],
        },
      ],
    },
  ],
};
