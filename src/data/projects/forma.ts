import type { Project } from "./types";

export const forma: Project = {
  slug: "forma",
  name: "Forma",
  tagline:
    "Real-time collaborative infinite canvas with CRDT sync, live presence, guest sharing, offline caching, and version history.",
  summary:
    "Forma is a collaborative whiteboard where people sketch, diagram, and plan together in real time. I designed and built it independently as a pnpm monorepo: a Next.js 16 web app, a Hocuspocus/Yjs collaboration server, and PostgreSQL persistence.",
  category: "personal",
  flagship: true,
  featured: true,
  order: 1,
  role: "Full-stack developer — sole designer and developer",
  timeframe: "2026",
  status: "Live demo",
  statusDetail:
    "Web app and the Hocuspocus collaboration server each run as Vercel deployments backed by PostgreSQL (Neon), private Vercel Blob storage, and optional Resend email; the repository also packages the collaboration server as a Docker container.",
  cover: {
    src: "/ss/forma-cover.webp",
    alt: "Forma canvas with two guest collaborators editing a Brainstorm board: sticky notes, a connector, a freehand stroke, a selected sticky note with the text formatting toolbar, and an open comment thread.",
    caption:
      "Live guest board with two connected collaborators. The selected sticky note shows the contextual formatting toolbar, Maya's comment thread is open, and presence avatars, save status, history, share, and export controls are visible. Screenshot from the deployed app.",
    width: 1600,
    height: 900,
  },
  tags: [
    "Next.js 16",
    "TypeScript",
    "Yjs",
    "Hocuspocus",
    "PostgreSQL",
    "Drizzle ORM",
    "WebSockets",
  ],
  highlights: [
    "Real-time multiplayer with Yjs CRDTs, Hocuspocus WebSockets, live cursors and collaborator presence.",
    "Workspaces, boards, owner/editor/viewer permissions, email invitations and revocable guest links.",
    "PostgreSQL persistence with merge-before-write transactions, snapshots, version history and offline cache.",
  ],
  quickFacts: [
    {
      label: "Type",
      value: "Real-time collaborative infinite canvas (web application)",
    },
    {
      label: "Deployables",
      value:
        "Next.js web app + Hocuspocus collaboration server (Vercel Function or Docker)",
    },
    { label: "Database", value: "PostgreSQL with Drizzle ORM and a Postgres LISTEN/NOTIFY sync relay" },
    {
      label: "Repository layout",
      value: "pnpm monorepo: 2 apps, 4 shared packages (canvas-core, collaboration, db, shared)",
    },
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
        "Postgres LISTEN/NOTIFY relay",
      ],
    },
    {
      category: "Backend & auth",
      items: [
        "Next.js Route Handlers",
        "Better Auth",
        "Optional GitHub/Google OAuth",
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
        "Resend / email outbox",
      ],
    },
    {
      category: "Testing & delivery",
      items: [
        "Vitest + React Testing Library",
        "Playwright + axe",
        "ESLint",
        "GitHub Actions",
        "Docker",
        "Vercel Functions",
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
            "Forma set out to build a collaborative infinite canvas that behaves like a desktop tool — instant local feedback, live cursors and presence, guest access without an account, and durable boards — while staying secure and deployable from a small, explicit set of services.",
            "I built the project independently as a deliberate study in real-time product engineering: CRDT document modelling, WebSocket authentication, multi-instance sync, safe multi-writer persistence, offline recovery, and a canvas engine that can be tested without a browser.",
          ],
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/forma-landing.webp",
              alt: "Forma landing page with the headline 'Think together on an infinite canvas', calls to action to start sketching or start a guest board, and a product preview.",
              caption:
                "The deployed landing page presents the product, guest entry point, template cards, and a preview of the collaborative canvas.",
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
      title: "What the product needed to do",
      blocks: [
        {
          type: "cards",
          cards: [
            {
              title: "Canvas & productivity",
              body: "Infinite canvas with shapes, sticky notes, text, text inside shapes, frames, connectors, freehand drawing, images, layers, grouping, align/distribute, smart guides, minimap, board search, comments, reusable components, undo/redo, and PNG/SVG export.",
            },
            {
              title: "Collaboration & sharing",
              body: "One Yjs CRDT document per board, live cursors, selections and presence, workspaces with explicit board roles (owner/editor/viewer), direct member invites, pending email invitations with accept/reject/resend/revoke, member invite links, and revocable expiring guest links.",
            },
            {
              title: "Accounts & guest access",
              body: "Email/password accounts with password reset, email verification, optional GitHub/Google OAuth and account deletion — plus guest boards and guest links that join with only a display name and are re-validated against the database on every request.",
            },
            {
              title: "Durability & safety",
              body: "Debounced PostgreSQL persistence with merge-before-write under a per-board advisory lock, automatic snapshots with restore previews and safety snapshots, IndexedDB offline cache, private image assets, Postgres-backed rate limits, workspace activity log, and health/metrics endpoints.",
            },
          ],
        },
        {
          type: "callout",
          title: "Explicitly out of scope for this version",
          tone: "info",
          body: "Real-time awareness fan-out is designed around one Postgres primary (instances relay document updates through LISTEN/NOTIFY rather than Redis); media is limited to images; and rich text formatting covers the supported text properties rather than a full document editor.",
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
            "A visitor can create an account, start a guest board from the landing page with a template, or join a board through a guest link. Signed-in users create workspaces, then boards or templates (blank, brainstorm, kanban, retro, flowchart). Opening a board connects the browser to the Hocuspocus collaboration server over WebSocket using a short-lived, board-scoped token minted by the Next.js API after it checks the session, guest cookie, or link and resolves access.",
            "Local edits go through typed commands in `@forma/canvas-core`, which validate element data and write only the changed keys to a Yjs document. Updates propagate to other clients through Hocuspocus; presence such as cursors, selections, names, text carets and colours travels through Yjs Awareness and is never persisted. Viewers receive updates and can export or comment, while editors draw and owners manage membership, invites, and guest links.",
            "The browser also keeps the latest document in IndexedDB per user and board, so an offline reload shows the last known board and reconnecting merges pending edits. Boards export to PNG from the same Konva components and to SVG covering every element type; image bytes live in private storage and are referenced in the document only by asset id.",
          ],
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/forma-board.webp",
              alt: "Forma canvas showing a Brainstorm template with eight sticky notes, three additional sticky notes added by a second collaborator, a connector arrow, a freehand stroke, and a remote cursor labelled Maya.",
              caption:
                "A second guest (Maya) joined through a guest link, added three sticky notes, and left a comment. Stefan drew the connector and freehand stroke; the live cursor, comment pin, presence avatars and 'Saved' status are synced in both browsers.",
              width: 1600,
              height: 900,
            },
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
              "Six steps: sign in or join as guest, open a board, mint a short-lived collaboration token, connect over WebSocket, edit locally through typed Yjs commands, then sync and persist through a debounced transaction.",
            steps: [
              {
                label: "Sign in or join as guest",
                detail:
                  "Better Auth validates account credentials and creates an HTTP-only session in PostgreSQL; guest links and guest boards issue signed, board-scoped guest cookies instead.",
              },
              {
                label: "Open board",
                detail:
                  "The Next.js server component resolves the caller's role with the shared access resolver in @forma/db, the same rules used by every HTTP route and the collaboration server.",
              },
              {
                label: "Mint collaboration token",
                detail:
                  "POST /api/boards/:id/collab-token issues a 60-second HS256 JWT bound to the user or guest and the board; the role is never trusted from the token.",
              },
              {
                label: "Connect WebSocket",
                detail:
                  "Hocuspocus verifies the JWT, re-reads membership, guest-link validity and role from PostgreSQL, and allows read-write or read-only access accordingly.",
              },
              {
                label: "Edit locally",
                detail:
                  "Typed canvas-core commands write to nested Y.Maps with LOCAL_ORIGIN, so the canvas updates immediately and undo only tracks local edits.",
              },
              {
                label: "Sync and persist",
                detail:
                  "Yjs updates relay to peers through Hocuspocus (and across instances via the Postgres sync relay); a debounced store merges state under a Postgres advisory lock and writes a new version.",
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
              "Simplified system diagram: browser, Next.js web app, Hocuspocus collaboration server, PostgreSQL, private asset storage, and optional email delivery.",
            summary:
              "The browser talks to the Next.js server over HTTPS for auth, CRUD, token minting, uploads and invitations, and to the collaboration server over WebSocket for Yjs updates and awareness. Both servers use the shared @forma/db package to access PostgreSQL; collaboration instances relay updates through Postgres LISTEN/NOTIFY; image bytes live in Vercel Blob or local disk.",
            columns: [
              {
                title: "Browser",
                subtitle: "Client application",
                nodes: [
                  {
                    title: "Next.js App Router UI",
                    detail:
                      "Landing, auth, dashboard, workspace, board, guest, invite, invitation and settings routes",
                  },
                  {
                    title: "React-Konva canvas",
                    detail:
                      "Client-only stage with tools, layers, minimap, comments, context toolbar, and export",
                  },
                  {
                    title: "@forma/canvas-core",
                    detail:
                      "Pure TypeScript geometry, element schemas, Yjs commands, undo/redo, comments, SVG export",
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
                subtitle: "apps/web on Vercel",
                nodes: [
                  {
                    title: "Better Auth",
                    detail:
                      "Email/password sessions in HTTP-only cookies, password reset, email verification, optional GitHub/Google OAuth",
                  },
                  {
                    title: "REST route handlers",
                    detail:
                      "Workspaces, boards, members, invitations, guest links, assets, components, snapshots, activity, health, rate limits",
                  },
                  {
                    title: "Collab token minting",
                    detail:
                      "Verifies session or guest cookie plus board access, then signs a 60-second board-scoped JWT",
                  },
                  {
                    title: "Postgres notifications",
                    detail:
                      "Publishes board ids on a Postgres channel after role, membership, or guest-link changes",
                  },
                ],
              },
              {
                title: "Collaboration server",
                subtitle: "apps/collaboration on Vercel Function or Docker",
                nodes: [
                  {
                    title: "Hocuspocus v4 + Yjs",
                    detail:
                      "WebSocket sync, awareness relay, read-only enforcement, document schema and payload limits",
                  },
                  {
                    title: "Connection registry",
                    detail:
                      "Revalidates roles and guest links every 15 s and closes sessions on invalidation",
                  },
                  {
                    title: "Persistence + snapshots",
                    detail:
                      "Advisory-locked store, merge-before-write, snapshot retention, save acknowledgements",
                  },
                  {
                    title: "Postgres sync relay",
                    detail:
                      "LISTEN/NOTIFY relays updates and awareness across serverless instances; large payloads use collab_sync_events",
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
                      "Users, workspaces, boards, members, invitations, documents, snapshots, assets, components, activity log, rate limits",
                  },
                  {
                    title: "Vercel Blob / local disk",
                    detail:
                      "Private image assets validated with sharp; image bytes never enter Yjs",
                  },
                  {
                    title: "Optional Resend email",
                    detail:
                      "Invitations, password resets and verification emails; without an API key messages are recorded in the email outbox",
                  },
                ],
              },
            ],
            flows: [
              "HTTPS: browser → Next.js server for authentication, workspace/board CRUD, invitations, guest links, token minting, and asset uploads.",
              "WSS: browser ↔ Hocuspocus server for Yjs updates and awareness; each connection is authenticated with a board-scoped JWT and revalidated against PostgreSQL.",
              "SQL: both the Next.js server and collaboration server access PostgreSQL through the shared @forma/db package; the relay uses a direct LISTEN connection.",
              "Relay: collaboration instances publish updates through pg_notify (or the collab_sync_events table for large payloads) so clients connected to different Vercel Function instances stay in sync without Redis.",
              "Assets: browser uploads through Next.js; bytes are validated and stored privately in Vercel Blob in production or local disk in development.",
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
              body: "CRDTs let concurrent edits merge without a central lock. Each element is its own nested Y.Map, so editing different fields of the same object (for example moving it while another user restyles it) merges cleanly; same-field conflicts resolve last-writer-wins. Trade-off: binary Yjs updates cannot be field-validated cheaply on the server, so clients validate every element with Zod schemas on read, and the server enforces document schema/limits, read-only connections, and permissions.",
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
              body: "A separate collaboration host cannot rely on the web app's session cookie. The Next.js server verifies the session, guest cookie or link and board access, then signs a 60-second HS256 token containing user/guest and board ids — never the role. The collaboration server re-reads membership and role from PostgreSQL at connect and every 15 seconds, with immediate invalidation via Postgres notifications.",
            },
            {
              title: "Explicit board sharing and board-scoped guest links",
              body: "Workspace membership lets users see a workspace and create boards, but boards are private by default and require an explicit board_members row. Guest links and invite links are hashed, expiring, revocable bearer tokens re-derived on every request; a single access resolver in @forma/db is shared by HTTP routes and the collaboration server so permission rules cannot drift between the two.",
            },
            {
              title: "Vercel Function + Postgres relay instead of a single container or Redis",
              body: "Hocuspocus usually assumes one long-lived process. To run on serverless infrastructure, the collaboration server is packaged as a Vercel Function and instances relay Yjs updates, awareness and invalidation through PostgreSQL LISTEN/NOTIFY, spilling large updates into collab_sync_events; the same code still runs as a Docker container when sticky single-instance hosting is preferable.",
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
            "Canvas engine separated from React and the network: packages/canvas-core owns coordinate transforms, cursor-centred zoom, element schemas, connector routing, comments, text-in-shape binding, clipboard, undo/redo, and SVG export, so most of it is testable in Node and shared by the web app and collaboration server.",
            "Persistence correctness handled in the database rather than relying on one process: the store transaction serialises writers per board, merges before writing, updates the version, and creates/prunes snapshots on a version and time policy. Restoring a snapshot creates a safety snapshot first and applies the restore as one undoable CRDT transaction.",
            "Offline resilience: the latest Yjs document is cached in IndexedDB per user and board with debounced writes, flush on hide/unload, and bounded LRU eviction (50 boards / 20 MB); cached edits merge on reconnect and the cache is cleared on sign-out or revocation.",
            "Images kept out of the CRDT: the browser downscales and compresses uploads to WebP (GIF preserved), the server validates real bytes/dimensions with sharp and stores them privately, and elements reference only an assetId plus geometry. PNG and standalone SVG exports embed the referenced images.",
            "Role and link changes take effect on open sessions: the collaboration server listens for Postgres invalidation notifications from the web app and closes affected connections immediately, while a periodic sweep acts as a fallback; guest links and guest cookies are re-checked on every request.",
            "Collaborative text, comments and components: text elements use Y.Text with remote carets, comments can attach to elements or canvas positions with replies and resolve state, and signed-in users can save and re-insert reusable component groups.",
          ],
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/forma-share.webp",
              alt: "Forma Share dialog for a guest board showing an Editor guest link expiring in seven days, copy and revoke controls, and a confirmation that the invite link was created.",
              caption:
                "Guest links are created from the Share dialog with an editor or viewer role and an expiry. Links can be revoked at any time and changes apply immediately to open sessions.",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/forma-history.webp",
              alt: "Forma Version history dialog listing two automatic board snapshots, Version 25 and Version 1, with a note that restoring replaces the canvas for everyone on the board.",
              caption:
                "Version history lists automatic snapshots; selecting one previews it as an SVG and restores it for all collaborators after creating a safety snapshot.",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/forma-export.webp",
              alt: "Forma Export menu opened from the board toolbar showing the options Export as PNG and Export as SVG.",
              caption:
                "Every board participant can export the canvas as PNG or standalone SVG; both paths render the same element model as the live canvas.",
              width: 1600,
              height: 900,
            },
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
            "Relational tables own identity, permissions, board metadata, invitations, snapshots, components, activity, and asset records. The live canvas itself is stored as an encoded Yjs document in board_documents, with point-in-time copies in board_snapshots. Board titles and membership stay in PostgreSQL so authorisation can be enforced in SQL-backed queries rather than inside the CRDT document.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "er",
            id: "forma-er",
            title: "Core entity relationships",
            caption:
              "Simplified ER diagram of the main Forma tables; Better Auth session/account/verification tables, board favorites, collab_sync_events, and rate_limits are omitted for readability.",
            summary:
              "Users own workspaces and can be members of workspaces and boards. Workspaces contain boards. Boards have explicit board_members with owner/editor/viewer roles, one current Yjs document, many snapshots, assets, favourite rows, invite links, invitations, and activity entries. Guests have synthetic user rows and board-scoped guest link rows.",
            entities: [
              {
                name: "users",
                note: "Better Auth user table + synthetic guest owners",
                fields: ["id (PK)", "name", "email (unique)", "email_verified", "avatar_url"],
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
                name: "board_invite_links",
                fields: ["id (PK)", "board_id → boards", "kind: member | guest", "token_hash", "role", "expires_at", "revoked_at"],
              },
              {
                name: "invitations",
                fields: ["id (PK)", "board/workspace scope", "invitee_email", "role", "status", "token_hash"],
              },
              {
                name: "email_notifications",
                note: "email outbox / delivery log",
                fields: ["id (PK)", "invitation_id → invitations", "recipient", "kind", "sent_at"],
              },
              {
                name: "components",
                note: "reusable component library",
                fields: ["id (PK)", "owner_id → users", "name", "elements (jsonb)"],
              },
              {
                name: "workspace_activity",
                note: "audit trail read by workspace owners",
                fields: ["id (PK)", "workspace_id → workspaces", "actor_id → users", "action", "metadata"],
              },
              {
                name: "assets",
                fields: ["id (PK)", "board_id → boards", "pathname", "mime_type", "width / height"],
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
              { from: "boards", to: "board_invite_links", label: "shares via member or guest links (1 → many)" },
              { from: "boards", to: "invitations", label: "pending email invites (1 → many)" },
              { from: "invitations", to: "email_notifications", label: "generates outbox rows (1 → many)" },
              { from: "users", to: "components", label: "saves reusable components (1 → many)" },
              { from: "workspaces", to: "workspace_activity", label: "records audit entries (1 → many)" },
              { from: "boards", to: "assets", label: "owns image assets (1 → many)" },
            ],
          },
        },
        {
          type: "table",
          caption:
            "Representative HTTP surface from the architecture documentation; every mutating route validates its input and checks the caller's role or guest-link access.",
          headers: ["Route area", "Responsibility"],
          rows: [
            [
              "/api/guest/boards, /api/guests/join",
              "Create a guest board from a template or join a board through an active guest link",
            ],
            [
              "/api/workspaces, /api/boards, /api/boards/:id",
              "Workspaces and boards: list, create, read, rename, delete, archive, duplicate, move, favourite, activity",
            ],
            [
              "/api/boards/:id/members, /invitations, /invite-links",
              "Board members, pending email invitations (accept/reject/resend/revoke), member invite links and guest links",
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
              "/api/boards/:id/assets/*",
              "Issue upload config/tokens, finalize with sharp validation, or serve private assets after viewer check",
            ],
            [
              "/api/components, /api/health",
              "Reusable component library CRUD and health check for deployment smoke tests",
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
              body: "Vitest suites cover shared roles and validation schemas, the pure canvas engine (geometry, zoom, connectors, hierarchy, text-in-shape, comments, z-order, undo/redo, export, 500-element scenarios), collaboration token/awareness helpers, and web UI logic including offline cache, templates, filters, comments, and command palette.",
            },
            {
              title: "Integration tests",
              body: "Web API tests run against a real PostgreSQL database (auth, workspaces, CRUD, permissions, invites, guest links, snapshots, uploads, rate limits, audit log, account deletion). Collaboration integration tests run real Hocuspocus servers and WebSockets to cover multi-client merges, guest access and revocation, viewer write rejection, persistence acknowledgements, merge-before-write, role demotion, offline reconnect, and a two-instance Postgres relay.",
            },
            {
              title: "End-to-end tests",
              body: "Playwright specs cover register → workspace → board → objects → reload persistence → PNG/SVG export, two-context live collaboration, access control, disconnect/reconnect convergence, guest/template flows, comments/components, a 500-element performance budget, axe accessibility checks, and visual regression.",
            },
            {
              title: "CI pipeline",
              body: "GitHub Actions runs lint, typecheck, unit tests, database migrations, integration tests, the production build, and a separate Playwright job with a PostgreSQL service container.",
            },
            {
              title: "Security controls",
              body: "Zod validation on API inputs, session-derived identity, CSP/HSTS/security headers, hashed invitation and invite-link tokens, signed board-scoped guest cookies, Postgres-backed shared rate limits, private assets validated server-side with sharp, server-side Yjs document schema and payload limits, and read-only WebSocket connections blocked from sending document updates.",
            },
            {
              title: "Performance choices",
              body: "Viewport pan/zoom updates layer transforms without re-rendering element nodes; drag previews mutate Konva nodes imperatively and commit throttled Yjs updates (~70 ms) grouped as one undo step; each element subscribes to its own nested Y.Map; presence updates are rAF-throttled in a DOM overlay; 500-element changes are covered by a CI performance budget.",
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
          body: "Run on an Android 14 tablet (aarch64, Node.js 26, Termux) against the pure @forma/canvas-core engine: on a 500-element board, a move commit plus propagation to a replica took about 0.16 ms, encoding the full state for persistence took about 10.4 ms, and applying a full state to a fresh replica took about 30 ms. Browser frame rate was not profiled on that device because Chromium was unavailable; these numbers describe engine work, not end-to-end network latency.",
        },
        {
          type: "bullets",
          items: [
            "Shipped a complete real-time product across two deployable apps: workspace and board management, explicit sharing, guest boards and links, email invitations, comments, reusable components, snapshots and version history, offline caching, and PNG/SVG export.",
            "Designed and documented six architecture decision records (auth and collab tokens, Yjs document model and undo, persistence, explicit board sharing, guest links, serverless WebSocket collaboration with a Postgres relay).",
            "Tested the risky parts at the right level: pure engine logic in Vitest, permissions and persistence against real PostgreSQL, WebSocket collaboration with real Hocuspocus servers, and multi-browser flows plus accessibility and visual checks in Playwright.",
          ],
        },
        {
          type: "cards",
          cards: [
            {
              title: "What I learned",
              body: "CRDT adoption moves difficulty from merge logic into permissions, persistence, and validation. Designing the document model and access rules first made the rest of the system easier to reason about and test, while a serverless WebSocket deployment forced me to make multi-instance sync explicit through Postgres rather than assuming one long-lived process.",
            },
            {
              title: "What I would improve next",
              body: "Profile long tasks and export durations in Chromium on low-end devices; add viewport culling for very large boards; replace full-state persistence with an append-only update log to narrow the crash window; and explore durable pub/sub for awareness fan-out beyond a single Postgres primary.",
            },
          ],
        },
      ],
    },
  ],
};
