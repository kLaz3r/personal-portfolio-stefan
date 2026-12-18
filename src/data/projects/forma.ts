import type { Project } from "./types";

export const forma: Project = {
  slug: "forma",
  name: "Forma",
  tagline:
    "Real-time collaborative infinite canvas with CRDT sync, offline caching, and version history.",
  summary:
    "Forma is a collaborative whiteboard where people sketch, diagram, and plan together in real time. I built it as a pnpm monorepo: a Next.js 16 web app, a Hocuspocus/Yjs collaboration server, and PostgreSQL persistence.",
  featured: true,
  order: 1,
  role: "Full-stack developer",
  timeframe: "2026",
  status: "Live demo",
  statusDetail:
    "Web app deployed on Vercel; the collaboration server is packaged as a separate Docker service and PostgreSQL runs as a managed database.",
  cover: {
    src: "/ss/forma-cover.svg",
    alt: "Illustrative cover showing a digital canvas with a sticky note, rectangle, ellipse, diamond, connector line, and two collaborator cursors.",
    caption:
      "Illustrative cover based on Forma's canvas elements and presence cursors — not a product screenshot.",
    width: 1200,
    height: 675,
    unoptimized: true,
  },
  tags: [
    "Next.js 16",
    "TypeScript",
    "Yjs",
    "Hocuspocus",
    "PostgreSQL",
    "Drizzle ORM",
  ],
  quickFacts: [
    { label: "Type", value: "Real-time collaborative web application" },
    { label: "Deployables", value: "Next.js web app + Hocuspocus collaboration server" },
    { label: "Database", value: "PostgreSQL with Drizzle ORM" },
    { label: "Repository layout", value: "pnpm monorepo: 2 apps, 4 shared packages" },
  ],
  stack: [
    {
      category: "Web app",
      items: [
        "Next.js 16 (App Router)",
        "React 19",
        "TypeScript (strict)",
        "Tailwind CSS v4",
        "React-Konva",
        "Zustand",
        "shadcn-style UI",
      ],
    },
    {
      category: "Collaboration",
      items: [
        "Yjs",
        "Hocuspocus v4",
        "y-protocols awareness",
        "jose (HS256 JWTs)",
      ],
    },
    {
      category: "Backend & auth",
      items: [
        "Next.js Route Handlers",
        "Better Auth",
        "Zod",
        "REST API",
        "PostgreSQL rate limiting",
      ],
    },
    {
      category: "Data & storage",
      items: [
        "PostgreSQL",
        "Drizzle ORM",
        "Vercel Blob / local disk",
        "IndexedDB offline cache",
      ],
    },
    {
      category: "Testing & delivery",
      items: [
        "Vitest",
        "React Testing Library",
        "Playwright",
        "ESLint",
        "GitHub Actions",
        "Docker",
        "pnpm workspaces",
      ],
    },
  ],
  links: {
    live: "https://forma-delta-six.vercel.app",
    repo: "https://github.com/kLaz3r/forma",
    additional: [
      {
        label: "Architecture doc",
        href: "https://github.com/kLaz3r/forma/blob/master/docs/architecture.md",
      },
    ],
  },
  sections: [
    {
      id: "context",
      eyebrow: "01 — Context",
      title: "The problem: make a shared canvas feel local",
      blocks: [
        {
          type: "paragraphs",
          paragraphs: [
            "A whiteboard is a coordination tool: several people need to draw, move, and edit the same canvas at once without overwriting each other's work. A naive implementation that periodically overwrites the full board state or relies on a central lock drops edits, flickers, or blocks collaborators.",
            "Forma set out to build a collaborative infinite canvas that behaves like a desktop tool — instant local feedback, live presence, and durable boards — while staying secure and deployable from a small, explicit set of services.",
            "The project was also a deliberate study in real-time product engineering: CRDT document modeling, WebSocket authentication, safe multi-writer persistence, offline recovery, and a canvas engine that can be tested without a browser.",
          ],
        },
      ],
    },
    {
      id: "scope",
      eyebrow: "02 — Goals & scope",
      title: "What the product needed to do",
      blocks: [
        {
          type: "cards",
          cards: [
            {
              title: "In scope",
              body: "Workspaces and boards, explicit owner/editor/viewer sharing, shapes, sticky notes, text, connectors, freehand drawing, images, layers, undo/redo, live cursors, offline reload, snapshots, and PNG/SVG export.",
            },
            {
              title: "Security model",
              body: "Sessions validated server-side, board membership checked on every HTTP route and WebSocket connection, short-lived board-scoped tokens, rate limits, and private image assets.",
            },
            {
              title: "Explicitly out of scope",
              body: "Email delivery for invitations (invites target registered users or shareable links), multi-region awareness fan-out (one collaboration instance is assumed for presence), and account deletion in this version.",
            },
          ],
        },
      ],
    },
    {
      id: "solution",
      eyebrow: "03 — Solution",
      title: "How a board is opened, edited, and saved",
      blocks: [
        {
          type: "paragraphs",
          paragraphs: [
            "A signed-in user creates a workspace, then creates a board or starts from a template (brainstorm, kanban, retro, flowchart). Opening a board connects the browser to the Hocuspocus collaboration server over WebSocket using a short-lived, board-scoped token minted by the Next.js API after it checks the session and membership.",
            "Local edits go through typed commands in `@forma/canvas-core`, which validate element data and write only the changed keys to a Yjs document. Updates propagate to other clients through Hocuspocus; presence such as cursors, selections, names, and colours travels only through Yjs Awareness and is never persisted. Viewers receive updates and can export, while editors draw and owners manage membership, invites, archive, and deletion.",
            "The browser also keeps the latest document in IndexedDB per user and board, so an offline reload shows the last known board and reconnecting syncs pending edits. Boards export to PNG from the same Konva components and to SVG covering every element type; image bytes live in private storage and are referenced in the document only by asset id.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "flow",
            id: "forma-board-flow",
            title: "Board session workflow",
            caption:
              "Simplified sequence of opening a board and applying one collaborative edit.",
            summary:
              "Six steps: sign in, open a board, mint a short-lived collaboration token, connect over WebSocket, edit locally through typed Yjs commands, then sync and persist through a debounced transaction.",
            steps: [
              {
                label: "Sign in",
                detail:
                  "Better Auth validates credentials and creates an HTTP-only session stored in PostgreSQL.",
              },
              {
                label: "Open board",
                detail:
                  "The Next.js server component checks the session and resolves the caller's board role with the shared access resolver.",
              },
              {
                label: "Mint collaboration token",
                detail:
                  "POST /api/boards/:id/collab-token issues a 60-second HS256 JWT bound to the user and board; the role is not trusted from the token.",
              },
              {
                label: "Connect WebSocket",
                detail:
                  "Hocuspocus verifies the JWT, re-reads membership and role from PostgreSQL, and allows read-write or read-only access accordingly.",
              },
              {
                label: "Edit locally",
                detail:
                  "Typed canvas-core commands write to nested Y.Maps with LOCAL_ORIGIN, so the canvas updates immediately and undo only tracks local edits.",
              },
              {
                label: "Sync and persist",
                detail:
                  "Yjs updates relay to peers through Hocuspocus; a debounced store merges state under a Postgres advisory lock and writes a new version.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "architecture",
      eyebrow: "04 — Architecture",
      title: "Two deployable apps, one shared data layer",
      blocks: [
        {
          type: "diagram",
          diagram: {
            kind: "architecture",
            id: "forma-architecture",
            title: "System architecture",
            caption:
              "Simplified system diagram: browser, Next.js web app, Hocuspocus collaboration server, PostgreSQL, and private asset storage.",
            summary:
              "The browser talks to the Next.js server over HTTPS for auth, CRUD, token minting, and uploads, and to the collaboration server over WebSocket for Yjs updates and awareness. Both servers use the shared @forma/db package to access PostgreSQL; image bytes live in Vercel Blob or local disk.",
            columns: [
              {
                title: "Browser",
                subtitle: "Client application",
                nodes: [
                  {
                    title: "Next.js App Router UI",
                    detail:
                      "Landing, auth, dashboard, workspace, board, invite, and settings routes",
                  },
                  {
                    title: "React-Konva canvas",
                    detail:
                      "Client-only stage with tools, layers, minimap, context menu, and export",
                  },
                  {
                    title: "@forma/canvas-core",
                    detail:
                      "Pure TypeScript geometry, element schemas, Yjs commands, undo/redo, SVG export",
                  },
                  {
                    title: "IndexedDB board cache",
                    detail:
                      "Per-user offline cache with debounced writes and LRU eviction",
                  },
                ],
              },
              {
                title: "Next.js server",
                subtitle: "apps/web",
                nodes: [
                  {
                    title: "Better Auth",
                    detail:
                      "Email/password sessions in HTTP-only cookies, stored through Drizzle",
                  },
                  {
                    title: "REST route handlers",
                    detail:
                      "Workspaces, boards, members, invites, assets, snapshots, rate limits",
                  },
                  {
                    title: "Collab token minting",
                    detail:
                      "Verifies session + board access, then signs a 60-second board-scoped JWT",
                  },
                  {
                    title: "Postgres invalidation",
                    detail:
                      "Publishes board ids on a Postgres channel after role or membership changes",
                  },
                ],
              },
              {
                title: "Collaboration server",
                subtitle: "apps/collaboration",
                nodes: [
                  {
                    title: "Hocuspocus v4 + Yjs",
                    detail:
                      "WebSocket sync, awareness relay, read-only enforcement",
                  },
                  {
                    title: "Connection registry",
                    detail:
                      "Revalidates roles every 15 s and closes sessions on invalidation",
                  },
                  {
                    title: "Persistence + snapshots",
                    detail:
                      "Advisory-locked store, merge-before-write, snapshot retention",
                  },
                ],
              },
              {
                title: "Data & services",
                subtitle: "Managed infrastructure",
                nodes: [
                  {
                    title: "PostgreSQL",
                    detail:
                      "Users, workspaces, boards, members, documents, snapshots, assets, rate limits",
                  },
                  {
                    title: "Vercel Blob / local disk",
                    detail:
                      "Private image assets; image bytes never enter Yjs",
                  },
                  {
                    title: "Container host",
                    detail:
                      "Dockerfile.collaboration packages the WebSocket server",
                  },
                ],
              },
            ],
            flows: [
              "HTTPS: browser → Next.js server for authentication, workspace/board CRUD, token minting, and asset uploads.",
              "WSS: browser ↔ Hocuspocus server for Yjs updates and awareness; each connection is authenticated with a board-scoped JWT.",
              "SQL: both the Next.js server and collaboration server access PostgreSQL through the shared @forma/db package.",
              "Assets: browser uploads through Next.js; bytes are validated and stored in Vercel Blob in production or local disk in development.",
              "Invalidation: Next.js publishes board ids on the forma_collab_invalidation Postgres channel; the collaboration server closes affected connections immediately as a fast path, with a 15-second sweep as fallback.",
            ],
          },
        },
      ],
    },
    {
      id: "decisions",
      eyebrow: "05 — Technical decisions",
      title: "Choices, alternatives, and trade-offs",
      blocks: [
        {
          type: "cards",
          cards: [
            {
              title: "Yjs + Hocuspocus over custom WebSocket sync",
              body: "CRDTs let concurrent edits merge without a central lock. Each element is its own nested Y.Map, so editing different fields of the same object (for example moving it while another user restyles it) merges cleanly; same-field conflicts resolve last-writer-wins. Trade-off: binary Yjs updates cannot be field-validated cheaply on the server, so clients validate every element with Zod schemas on read, and the server enforces payload limits, read-only connections, and permissions.",
            },
            {
              title: "Fractional z-order instead of a shared array",
              body: "Stacking order is a fractional-indexing string stored on each element rather than a position in a shared Y.Array. Reordering becomes a single-key write that does not conflict with concurrent inserts; deterministic tie-breaking by element id keeps rendering stable.",
            },
            {
              title: "Local-only undo with superseded-step protection",
              body: "createLocalHistory scopes a Y.UndoManager to the elements map and tracks only LOCAL_ORIGIN transactions, so undo never reverts a collaborator's work. Yjs has an edge case where a fully superseded undo step can cascade into an older step and delete an element; the wrapper inspects the top undo entry first and consumes superseded steps as no-ops.",
            },
            {
              title: "Advisory lock + merge-before-write persistence",
              body: "Saves are debounced (1.5 s, max 8 s) and run inside one Postgres transaction with pg_advisory_xact_lock. The stored state is merged into the live document with Y.applyUpdate before re-encoding and incrementing a version counter. This avoids lost updates across multiple server instances at the cost of re-encoding the full document per save.",
            },
            {
              title: "Short-lived board-scoped JWT for WebSockets",
              body: "A separate collaboration host cannot rely on the web app's session cookie. The Next.js server verifies the session and board access, then signs a 60-second HS256 token containing user and board ids — never the role. The collaboration server re-reads membership and role from PostgreSQL at connect and periodically, with immediate invalidation via Postgres notifications.",
            },
            {
              title: "Explicit board sharing",
              body: "Workspace membership lets users see a workspace and create boards, but boards are private by default and require an explicit board_members row. A single access resolver in @forma/db is shared by HTTP routes and the collaboration server so permission rules cannot drift between the two.",
            },
          ],
        },
      ],
    },
    {
      id: "implementation",
      eyebrow: "06 — Implementation",
      title: "Where the hard parts live",
      blocks: [
        {
          type: "bullets",
          items: [
            "Canvas engine separated from React and the network: packages/canvas-core owns coordinate transforms, cursor-centred zoom, element schemas, connector routing, clipboard, undo/redo, and SVG export, so most of it is testable in Node and shared by the web app and collaboration server.",
            "Persistence correctness handled in the database rather than relying on one process: the store transaction serialises writers per board, merges before writing, updates the version, and creates/prunes snapshots on a version and time policy.",
            "Offline resilience: the latest Yjs document is cached in IndexedDB per user and board with debounced writes, flush on hide/unload, and bounded LRU eviction (50 boards / 20 MB); the cache is cleared on sign-out or revocation.",
            "Images kept out of the CRDT: the browser downscales and compresses uploads, the server validates them with sharp and stores them privately, and elements reference only an assetId plus geometry. PNG and standalone SVG exports embed the referenced images.",
            "Role changes take effect on open sessions: the collaboration server listens for Postgres invalidation notifications from the web app and closes affected connections immediately, while a periodic sweep acts as a fallback.",
          ],
        },
        {
          type: "code",
          filename: "apps/collaboration/src/persistence/persistence.ts",
          language: "ts",
          caption:
            "Excerpt from the persistence transaction: a per-board advisory lock serialises writers and the stored state is merged into the live Yjs document before saving.",
          code: `export async function storeBoardDocument(db, boardId, liveDocument, options) {
  return db.transaction(async (tx) => {
    await tx.execute(
      sql\`select pg_advisory_xact_lock(hashtext(\${boardId}))\`,
    );

    // ...load the existing board_documents row (or seed an empty state)...

    // Merge any state persisted by another writer into the live document.
    Y.applyUpdate(liveDocument, storedState, PERSISTENCE_ORIGIN);
    const encoded = Y.encodeStateAsUpdate(liveDocument);
    const version = baseVersion + 1;
    const now = new Date();

    await tx
      .update(boardDocuments)
      .set({ state: Buffer.from(encoded), version, updatedAt: now })
      .where(eq(boardDocuments.boardId, boardId));

    // ...create and prune snapshots inside the same transaction...
  });
}`,
        },
      ],
    },
    {
      id: "data-model",
      eyebrow: "07 — Data model",
      title: "Relational metadata, CRDT documents",
      blocks: [
        {
          type: "paragraphs",
          paragraphs: [
            "Relational tables own identity, permissions, board metadata, snapshots, and asset records. The live canvas itself is stored as an encoded Yjs document in board_documents, with point-in-time copies in board_snapshots. Board titles and membership stay in PostgreSQL so authorisation can be enforced in SQL-backed queries rather than inside the CRDT document.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "er",
            id: "forma-er",
            title: "Core entity relationships",
            caption:
              "Simplified ER diagram of the main Forma tables; Better Auth tables and rate_limits are omitted for readability.",
            summary:
              "Users own workspaces and can be members of workspaces and boards. Workspaces contain boards. Boards have explicit board_members with owner/editor/viewer roles, one current Yjs document, many snapshots, assets, favourites, and invite links.",
            entities: [
              {
                name: "users",
                note: "Better Auth user table",
                fields: ["id (PK)", "name", "email (unique)", "avatar_url"],
              },
              {
                name: "workspaces",
                fields: ["id (PK)", "name", "owner_id → users"],
              },
              {
                name: "workspace_members",
                fields: ["workspace_id → workspaces", "user_id → users", "role"],
              },
              {
                name: "boards",
                fields: ["id (PK)", "workspace_id → workspaces", "created_by → users", "title", "archived_at"],
              },
              {
                name: "board_members",
                fields: ["board_id → boards", "user_id → users", "role: owner | editor | viewer"],
              },
              {
                name: "board_documents",
                fields: ["board_id (PK) → boards", "state (bytea)", "version"],
              },
              {
                name: "board_snapshots",
                fields: ["id (PK)", "board_id → boards", "state", "version", "created_at"],
              },
              {
                name: "assets",
                fields: ["id (PK)", "board_id → boards", "pathname", "mime_type", "width / height"],
              },
              {
                name: "board_invite_links",
                fields: ["id (PK)", "board_id → boards", "token (unique)", "role", "expires_at"],
              },
            ],
            relationships: [
              { from: "users", to: "workspaces", label: "owns (1 → many)" },
              { from: "users", to: "workspace_members", label: "belongs to (1 → many)" },
              { from: "workspaces", to: "boards", label: "contains (1 → many)" },
              { from: "users", to: "board_members", label: "explicit access (1 → many)" },
              { from: "boards", to: "board_members", label: "has members (1 → many)" },
              { from: "boards", to: "board_documents", label: "has one current state (1 → 1)" },
              { from: "boards", to: "board_snapshots", label: "has history (1 → many)" },
              { from: "boards", to: "assets", label: "owns image assets (1 → many)" },
              { from: "boards", to: "board_invite_links", label: "shares via links (1 → many)" },
            ],
          },
        },
        {
          type: "table",
          caption:
            "Representative HTTP surface from the architecture documentation; every mutating route validates its input and checks the caller's role.",
          headers: ["Route area", "Responsibility"],
          rows: [
            [
              "/api/boards, /api/boards/:id",
              "List, create, read, rename, delete boards; archive, duplicate, move, favourite",
            ],
            [
              "/api/boards/:id/members",
              "List, invite by email, change role, remove members (owner only for mutations)",
            ],
            [
              "/api/boards/:id/collab-token",
              "Mint a short-lived board-scoped WebSocket token after access checks",
            ],
            [
              "/api/boards/:id/snapshots",
              "List and preview version history; restore creates a safety snapshot first",
            ],
            [
              "/api/boards/:id/assets/upload",
              "Issue upload config/tokens, finalize with sharp validation, or serve private assets after viewer check",
            ],
          ],
        },
      ],
    },
    {
      id: "quality",
      eyebrow: "08 — Quality & security",
      title: "How correctness is protected",
      blocks: [
        {
          type: "cards",
          cards: [
            {
              title: "Unit tests",
              body: "Vitest suites cover shared roles and validation schemas, the pure canvas engine (geometry, zoom, connectors, z-order, undo/redo, export, 500-element scenarios), collaboration token/awareness helpers, and web UI logic including the offline cache.",
            },
            {
              title: "Integration tests",
              body: "Web API tests run against a real PostgreSQL database (auth, CRUD, permissions, invites, snapshots, uploads, rate limits, pagination). Collaboration integration tests run real Hocuspocus servers and WebSockets to cover multi-client merges, viewer write rejection, persistence acknowledgements, merge-before-write, role demotion, and offline reconnect.",
            },
            {
              title: "End-to-end tests",
              body: "Playwright specs cover register → workspace → board → objects → reload persistence → PNG/SVG export → rename, two-context live collaboration, access control from denied to viewer to editor to removed, and disconnect/reconnect convergence.",
            },
            {
              title: "CI pipeline",
              body: "GitHub Actions runs lint, typecheck, unit tests, database migrations, integration tests, the production build, and a separate Playwright job with a PostgreSQL service container.",
            },
            {
              title: "Security controls",
              body: "Zod validation on API inputs, session-derived user identity, consistent error envelopes, Postgres-backed fixed-window rate limits on token minting, invites, uploads, and auth, private assets validated server-side with sharp, and read-only WebSocket connections blocked from sending document updates.",
            },
            {
              title: "Performance choices",
              body: "Viewport pan/zoom updates layer transforms without re-rendering element nodes; drag previews mutate Konva nodes imperatively and commit throttled Yjs updates (~70 ms) grouped as one undo step; each element subscribes to its own nested Y.Map; presence updates are rAF-throttled in a DOM overlay.",
            },
          ],
        },
      ],
    },
    {
      id: "results",
      eyebrow: "09 — Results & lessons",
      title: "Measured results and what comes next",
      blocks: [
        {
          type: "callout",
          title: "Measured benchmark (from docs/performance.md)",
          tone: "info",
          body: "Run on an Android 14 tablet (aarch64, Node.js 26, Termux) against the pure @forma/canvas-core engine: on a 500-element board, a move commit plus propagation to a replica took about 0.16 ms, and encoding the full state for persistence took about 10.4 ms. Browser frame rate was not profiled on that device because Chromium was unavailable; these numbers describe engine work, not end-to-end network latency.",
        },
        {
          type: "cards",
          cards: [
            {
              title: "What I learned",
              body: "CRDT adoption moves difficulty from merge logic into permissions, persistence, and validation. Designing the document model and access rules first made the rest of the system easier to reason about and test.",
            },
            {
              title: "What I would improve next",
              body: "Profile long tasks and export durations in Chromium; add viewport culling for very large boards; replace full-state persistence with an append-only update log to narrow the crash window; add pending email invitations; and support horizontal scaling beyond a single awareness instance.",
            },
          ],
        },
      ],
    },
  ],
};
