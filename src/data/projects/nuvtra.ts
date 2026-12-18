import type { Project } from "./types";

export const nuvtra: Project = {
  slug: "nuvtra",
  name: "Nuvtra",
  tagline:
    "A full-stack social platform with feeds, messaging, moderation, creator analytics, and a self-hosted auth stack.",
  summary:
    "Nuvtra is a self-contained social network built with Next.js 15, TypeScript, PostgreSQL, Drizzle ORM, Better Auth, and Vercel Blob. It covers posting and media, social interactions, discovery, direct messages, stories, moderation, and an admin dashboard without relying on an external auth provider.",
  featured: true,
  order: 2,
  role: "Full-stack developer",
  timeframe: "2024 – Present",
  status: "Live demo",
  statusDetail:
    "Deployed on Vercel with a Neon PostgreSQL database and Vercel Blob storage. The UI copy is currently in Romanian.",
  cover: {
    src: "/ss/nuvtra-signin.png",
    alt: "Nuvtra sign-in page in Romanian, showing the brand headline, email and password fields, and login button.",
    caption:
      "Nuvtra sign-in screen (Romanian UI copy). Screenshot from the project repository.",
    width: 2560,
    height: 1600,
  },
  tags: [
    "Next.js 15",
    "TypeScript",
    "PostgreSQL",
    "Drizzle ORM",
    "Better Auth",
    "Vercel Blob",
  ],
  quickFacts: [
    { label: "Type", value: "Social network web application" },
    { label: "Database", value: "PostgreSQL (Neon) via Drizzle ORM" },
    { label: "API surface", value: "55 Next.js route handlers" },
    { label: "Schema", value: "19 tables across 12 ordered SQL migrations" },
  ],
  stack: [
    {
      category: "Framework & UI",
      items: [
        "Next.js 15 (App Router)",
        "React 18",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui + Radix UI",
        "next-themes",
      ],
    },
    {
      category: "Backend & auth",
      items: [
        "Better Auth (email + password)",
        "Next.js Route Handlers",
        "Zod",
        "@t3-oss/env-nextjs",
        "Database-backed rate limiting",
        "Same-origin CSRF checks",
      ],
    },
    {
      category: "Data & storage",
      items: [
        "PostgreSQL (Neon)",
        "Drizzle ORM / Drizzle Kit",
        "Vercel Blob",
        "GIN / trigram indexes",
        "unstable_cache + revalidateTag",
      ],
    },
    {
      category: "Testing & tooling",
      items: [
        "Vitest",
        "React Testing Library",
        "Playwright",
        "ESLint",
        "Prettier",
        "pnpm",
      ],
    },
  ],
  links: {
    live: "https://nuvtra.vercel.app",
    repo: "https://github.com/kLaz3r/nuvtra",
  },
  sections: [
    {
      id: "context",
      eyebrow: "01 — Context",
      title: "A social platform as a full-stack stress test",
      blocks: [
        {
          type: "paragraphs",
          paragraphs: [
            "Social applications combine nearly every difficult part of product engineering in one place: authentication, relational data with many-to-many relationships, media uploads, privacy rules, notifications, moderation, search, and feeds that must stay fast as data grows.",
            "Nuvtra set out to build a complete social network — accounts, text and image posts, likes, comments, follows, notifications, search, stories, collections, direct messages, creator analytics, and moderation — as a self-contained application that can run on Vercel's Hobby tier without an external auth provider or paid service.",
            "That constraint shaped the architecture: authentication is self-hosted with Better Auth in the same PostgreSQL database, media is stored in Vercel Blob through an authenticated server route, and every feature is implemented in one Next.js codebase with explicit server-side authorization.",
          ],
        },
      ],
    },
    {
      id: "scope",
      eyebrow: "02 — Goals & scope",
      title: "What was in scope",
      blocks: [
        {
          type: "cards",
          cards: [
            {
              title: "Accounts & profiles",
              body: "Email and password sign-up/sign-in, persistent HTTP-only sessions, editable usernames, bios, locations, avatars, private-account toggle, verified badges managed server-side, and account data export and deletion in settings.",
            },
            {
              title: "Posts & social graph",
              body: "Text and multi-image posts (up to four images), optimistic likes, paginated comments, follow/unfollow, mentions and hashtags, bookmarks, collections, pinned posts, drafts, and scheduled posts.",
            },
            {
              title: "Discovery & messaging",
              body: "For You and Following feeds, interest-ranked posts from hashtags, trending topics, debounced people/post search, 1:1 direct messages with unread counts and read state, 24-hour stories, and follow suggestions.",
            },
            {
              title: "Safety & operations",
              body: "Reports, blocks, moderation status filtering, soft deletion, role-protected admin dashboard with report queue and user management, creator analytics with 14-day audience growth, and a normalized database query monitor.",
            },
          ],
        },
        {
          type: "callout",
          title: "Deliberate constraints and non-goals",
          tone: "info",
          body: "The product targets a single Next.js deployment and managed PostgreSQL/Blob services. UI copy is Romanian only. Scheduled posts are published lazily when feed/query code runs, and messaging/notifications use visibility-aware polling rather than WebSockets or SSE.",
        },
      ],
    },
    {
      id: "solution",
      eyebrow: "03 — Solution",
      title: "The user journey",
      blocks: [
        {
          type: "paragraphs",
          paragraphs: [
            "A new visitor creates an account with an email and password and lands on a feed with two tabs: Pentru tine (For You) and Urmărești (Following). The For You feed ranks posts by hashtags drawn from content the user has liked, saved, or seen from followed accounts, while both feeds load more posts through cursor-based infinite scroll.",
            "From the composer, a user can publish text and up to four images, save a draft, or schedule a post for later. They can like, comment, save, share, pin, edit, or soft-delete their own posts; follow other accounts; and receive in-app notifications for likes, comments, follows, and mentions. A notification for a like or follow is removed when the underlying action is undone, so a later re-like or re-follow creates a fresh notification.",
            "Profiles collect posts, follower/following lists, and a bio; search returns users and posts; messages provide 1:1 threads with unread counts; stories expire after 24 hours; collections organize saved posts. Creators get a dashboard with totals, a 14-day audience chart, and per-post unique views, likes, comments, and bookmarks. Admins get a protected area for platform stats, reports, user verification/roles, soft deletion, and database query monitoring.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "sequence",
            id: "nuvtra-auth-flow",
            title: "Sign-in and authenticated request flow",
            caption:
              "Simplified authentication sequence based on the repository's README and auth route handler.",
            summary:
              "Credentials are posted to Better Auth through a rate-limited Next.js route; Better Auth verifies the password hash against PostgreSQL and sets an HTTP-only session cookie. Later requests validate the session server-side before route handlers query the database.",
            actors: ["Browser", "Next.js API", "Better Auth", "PostgreSQL"],
            messages: [
              {
                step: 1,
                from: "Browser",
                to: "Next.js API",
                label: "POST /api/auth/sign-in/email with email and password",
              },
              {
                step: 2,
                from: "Next.js API",
                to: "PostgreSQL",
                label: "Rate-limit buckets: per email/handle and per IP",
              },
              {
                step: 3,
                from: "Next.js API",
                to: "Better Auth",
                label: "Forward credentials to Better Auth handler",
              },
              {
                step: 4,
                from: "Better Auth",
                to: "PostgreSQL",
                label: "Load account and verify password hash; create session row",
              },
              {
                step: 5,
                from: "Better Auth",
                to: "Browser",
                label: "Set-Cookie with HTTP-only session cookie (token stripped from JSON body)",
                response: true,
              },
              {
                step: 6,
                from: "Browser",
                to: "Next.js API",
                label: "Authenticated request (for example POST /api/posts/create) with session cookie",
              },
              {
                step: 7,
                from: "Next.js API",
                to: "PostgreSQL",
                label: "Validate session, authorize ownership/blocks/privacy, then read or write data",
              },
              {
                step: 8,
                from: "Next.js API",
                to: "Browser",
                label: "JSON response with user-controlled DTO or consistent error payload",
                response: true,
              },
            ],
          },
        },
      ],
    },
    {
      id: "architecture",
      eyebrow: "04 — Architecture",
      title: "One Next.js app, managed data services",
      blocks: [
        {
          type: "diagram",
          diagram: {
            kind: "architecture",
            id: "nuvtra-architecture",
            title: "System architecture",
            caption:
              "Simplified system diagram: browser, Vercel-hosted Next.js app, middleware, feature and auth route handlers, PostgreSQL, and Vercel Blob.",
            summary:
              "The browser communicates over HTTPS with a single Next.js deployment on Vercel. Middleware gates pages by session cookie and rejects cross-site mutating API requests. Route handlers derive the user from the session, call the Better Auth handler, validate inputs with Zod, and access PostgreSQL through Drizzle or store validated images in Vercel Blob.",
            columns: [
              {
                title: "Browser",
                subtitle: "Next.js client UI",
                nodes: [
                  {
                    title: "App Router pages",
                    detail:
                      "Feed, post detail, profile, search, messages, saved, creator, admin, settings, auth",
                  },
                  {
                    title: "Client interactions",
                    detail:
                      "Optimistic likes, debounced search, infinite scroll, visibility-aware polling",
                  },
                ],
              },
              {
                title: "Next.js on Vercel",
                subtitle: "Single deployable",
                nodes: [
                  {
                    title: "Middleware",
                    detail:
                      "Session cookie gate for protected pages; same-origin checks for mutating API requests",
                  },
                  {
                    title: "Server Components + Route Handlers",
                    detail:
                      "55 API route handlers covering posts, social graph, messages, stories, collections, admin, creator",
                  },
                  {
                    title: "Better Auth handler",
                    detail:
                      "/api/auth/[...all] with rate limits and session-token stripping",
                  },
                  {
                    title: "Upload API",
                    detail:
                      "/api/upload: auth, MIME/size allow-list, magic-byte check, sharp re-encode, then put to Blob",
                  },
                ],
              },
              {
                title: "Managed services",
                subtitle: "Neon + Vercel",
                nodes: [
                  {
                    title: "PostgreSQL (Neon)",
                    detail:
                      "19 tables via Drizzle ORM; unique constraints, check constraints, cursor and GIN indexes",
                  },
                  {
                    title: "Vercel Blob",
                    detail:
                      "Public image URLs referenced by posts, stories, and avatars",
                  },
                ],
              },
            ],
            flows: [
              "HTTPS: browser → middleware → pages and route handlers on Vercel.",
              "Auth: Better Auth reads and writes sessions, accounts, and users in PostgreSQL; responses set HTTP-only cookies.",
              "Data: feature route handlers query PostgreSQL through Drizzle with server-derived user ids and Zod-validated payloads.",
              "Media: browser sends multipart form data to /api/upload; the server validates and re-encodes the image, then uploads it to Vercel Blob and stores the URL in PostgreSQL.",
              "Background-ish work: scheduled posts are published lazily by guarded indexed queries; expired rate-limit buckets are cleaned opportunistically.",
            ],
          },
        },
      ],
    },
    {
      id: "decisions",
      eyebrow: "05 — Technical decisions",
      title: "Key engineering choices",
      blocks: [
        {
          type: "cards",
          cards: [
            {
              title: "Self-hosted Better Auth over an external provider",
              body: "Sessions, accounts, and users live in the same PostgreSQL database through Drizzle, so the app needs no third-party auth domain or paid service. Identity is always derived from the server-validated session, and the auth route strips session tokens from JSON responses while preserving Set-Cookie headers.",
            },
            {
              title: "Server-side authorization and explicit DTOs",
              body: "API routes never trust client-supplied user ids. Ownership checks, block relationships, and private-account gates are applied across feeds, search, post detail, comments, likes, follows, saves, collections, stories, views, and messaging, and public profiles are returned through explicit DTOs instead of raw user rows.",
            },
            {
              title: "Keyset cursor pagination over offset pages",
              body: "Feeds, comments, search, saved posts, collections, and messages paginate with a base64url cursor over (timestamp, id) rather than OFFSET. This keeps pages stable when new rows arrive during infinite scroll, and parseLimit caps page sizes (default 10, max 30).",
            },
            {
              title: "Database-backed rate limiting",
              body: "A fixed-window limiter is implemented as one atomic INSERT ... ON CONFLICT DO UPDATE per request in PostgreSQL, keyed by a SHA-256 hash of scope, identifier, and client IP. It avoids an extra Redis dependency and applies to sign-in, sign-up, post creation, comments, and uploads, with opportunistic cleanup of expired buckets.",
            },
            {
              title: "Defense in depth for image uploads",
              body: "The upload route checks MIME type and a 4 MB size limit, detects the real image type from magic bytes, rejects oversized dimensions or pixel counts, re-encodes with sharp (stripping EXIF/GPS metadata), and only then uploads to Vercel Blob. Client-side checks are treated as UX, not security.",
            },
            {
              title: "Caching and aggregated counts",
              body: "Public profile identity and follower counts use unstable_cache with a 60-second revalidation window and tag invalidation on mutations. Feeds aggregate like and comment counts in SQL instead of loading all rows, and public profile lists are paginated.",
            },
            {
              title: "Polling chosen over real-time transport",
              body: "Messages and notifications use visibility-aware polling instead of WebSockets or SSE to stay within the single-deployment, Hobby-tier constraint. The trade-off is slightly delayed updates in exchange for much simpler infrastructure and connection lifecycle handling.",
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
            "Same-origin CSRF guard in middleware: mutating API methods are rejected when Sec-Fetch-Site is cross-site or when the Origin host does not match the forwarded host.",
            "Auth rate limits: sign-in is limited per email/handle and per IP, sign-up has separate stricter buckets, and IP-only buckets prevent bypassing a per-handle limit by rotating identifiers.",
            "Notification lifecycle: partial unique indexes prevent duplicate active notifications, while unliking or unfollowing deletes the notification so a later action creates a fresh one.",
            "Data model hardening: database checks for content lengths, self-follow prevention, unique relationships, soft deletion timestamps, and schema-prefixed tables (nuvtra_*) for safe sharing of a database.",
            "Moderation and admin: posts and comments carry moderation_status; reports have statuses and targets; admin routes are role-protected and expose overview stats, report actions, user updates, and a query monitor that stores normalized query shapes without parameters.",
            "Deployment gate: a Vercel ignore-build script checks required CI status before deploying.",
          ],
        },
        {
          type: "code",
          filename: "src/app/api/upload/route.ts",
          language: "ts",
          caption:
            "Upload handling (excerpt): the declared MIME type is not trusted; magic bytes and sharp re-encoding validate and normalise the image before storage.",
          code: `const validation = validateImageFile({
  type: file.type,
  size: file.size,
});
if (!validation.valid) {
  return NextResponse.json({ error: validation.error }, { status: 400 });
}

const bytes = new Uint8Array(await file.arrayBuffer());
const detected = detectImageType(bytes); // checks JPEG/PNG/GIF/WebP magic bytes
if (!detected) {
  return NextResponse.json(
    { error: "Conținutul fișierului nu este o imagine validă." },
    { status: 400 },
  );
}

const processed = await reencodeImage(bytes, detected);
if (!processed) {
  return NextResponse.json(
    {
      error:
        "Imaginea nu a putut fi procesată sau are dimensiuni prea mari.",
    },
    { status: 400 },
  );
}

const blob = await put(
  \`uploads/\${crypto.randomUUID()}.\${EXTENSIONS[detected]}\`,
  processed,
  { access: "public", contentType: detected, addRandomSuffix: false },
);
return NextResponse.json({ url: blob.url });`,
        },
      ],
    },
    {
      id: "data-model",
      eyebrow: "07 — Data model & API",
      title: "Nineteen tables behind the product",
      blocks: [
        {
          type: "paragraphs",
          paragraphs: [
            "The schema is split into twelve ordered SQL migrations, starting from the base auth/social tables and adding hardening constraints, feed features, interactions, creator analytics, moderation, admin roles, rate limits, and performance/security indexes. Core tables are prefixed with nuvtra_ through Drizzle's table creator.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "er",
            id: "nuvtra-er",
            title: "Core entity relationships",
            caption:
              "Simplified ER diagram of the central Nuvtra tables; joins such as collections, stories, messages, reports, blocks, views, and rate limits are summarised below.",
            summary:
              "Users author posts, comments, stories, messages, and collections; users follow other users; posts have comments and likes; users save posts and receive notifications. Unique indexes prevent duplicate likes, saves, follows, views, and active notifications.",
            entities: [
              {
                name: "nuvtra_user",
                fields: ["id (PK)", "username (unique)", "email (unique)", "role", "verified", "is_private", "deleted_at"],
              },
              {
                name: "nuvtra_post",
                fields: ["id (PK)", "author_id → user", "content", "media_urls[]", "hashtags[]", "status", "pinned", "moderation_status"],
              },
              {
                name: "nuvtra_comment",
                fields: ["id (PK)", "post_id → post", "author_id → user", "content", "moderation_status"],
              },
              {
                name: "nuvtra_like",
                fields: ["id (PK)", "user_id → user", "post_id → post", "unique(user_id, post_id)"],
              },
              {
                name: "nuvtra_follow",
                fields: ["id (PK)", "follower_id → user", "following_id → user", "unique(follower, following)"],
              },
              {
                name: "nuvtra_saved_post",
                fields: ["id (PK)", "user_id → user", "post_id → post", "unique(user_id, post_id)"],
              },
              {
                name: "nuvtra_notification",
                fields: ["id (PK)", "user_id → user", "type", "post_id", "is_read", "partial unique indexes"],
              },
              {
                name: "nuvtra_collection",
                fields: ["id (PK)", "user_id → user", "name", "unique(user_id, name)"],
              },
              {
                name: "nuvtra_story",
                fields: ["id (PK)", "author_id → user", "image_url", "expires_at"],
              },
              {
                name: "nuvtra_message",
                fields: ["id (PK)", "sender_id → user", "recipient_id → user", "content", "read_at"],
              },
              {
                name: "nuvtra_report",
                fields: ["id (PK)", "reporter_id → user", "target_type", "target_id", "status"],
              },
              {
                name: "nuvtra_block",
                fields: ["id (PK)", "blocker_id → user", "blocked_id → user", "unique(blocker, blocked)"],
              },
            ],
            relationships: [
              { from: "nuvtra_user", to: "nuvtra_post", label: "authors (1 → many)" },
              { from: "nuvtra_post", to: "nuvtra_comment", label: "has comments (1 → many)" },
              { from: "nuvtra_post", to: "nuvtra_like", label: "receives likes (1 → many)" },
              { from: "nuvtra_user", to: "nuvtra_follow", label: "follower / following (many ↔ many)" },
              { from: "nuvtra_user", to: "nuvtra_saved_post", label: "saves posts (1 → many)" },
              { from: "nuvtra_user", to: "nuvtra_notification", label: "receives (1 → many)" },
              { from: "nuvtra_user", to: "nuvtra_collection", label: "owns (1 → many)" },
              { from: "nuvtra_collection", to: "nuvtra_saved_post", label: "organizes via collection_post" },
              { from: "nuvtra_user", to: "nuvtra_message", label: "sends / receives (1 → many)" },
              { from: "nuvtra_user", to: "nuvtra_block", label: "blocks (1 → many)" },
              { from: "nuvtra_user", to: "nuvtra_report", label: "files (1 → many)" },
            ],
          },
        },
        {
          type: "table",
          caption:
            "API route groups selected from the 55 route handlers in src/app/api.",
          headers: ["Route group", "Endpoints"],
          rows: [
            ["Auth & accounts", "/api/auth/[...all], /api/users/* (get, update, delete, export, posts, follows)"],
            ["Posts", "/api/posts/* (create, update, delete, get, feed, detail, pin, publish, save, saved, trending, view)"],
            ["Interactions", "/api/comments/*, /api/like/*, /api/follow/*, /api/followers/*, /api/following/*"],
            ["Content", "/api/messages/*, /api/stories/*, /api/collections/*, /api/notifications/*"],
            ["Discovery & safety", "/api/search/*, /api/reports, /api/blocks, /api/profile/*"],
            ["Admin & creator", "/api/admin/* (overview, reports, moderate, users, db-monitor), /api/creator/analytics"],
            ["Uploads", "/api/upload"],
          ],
        },
      ],
    },
    {
      id: "quality",
      eyebrow: "08 — Quality & security",
      title: "Verification and safeguards",
      blocks: [
        {
          type: "cards",
          cards: [
            {
              title: "Testing strategy",
              body: "Vitest unit tests cover cursor encoding, hashtag and mention extraction, upload validation, middleware behavior, validation schemas, the database monitor, and React interaction components. Integration tests exercise access control, admin features, creator features, safety features, security features, social features, and social routes against PostgreSQL. A Playwright spec covers end-to-end flows.",
            },
            {
              title: "Error handling",
              body: "Route handlers return consistent JSON errors for auth, validation, conflict, and server failures; unique violations are detected explicitly; loading skeletons and error boundaries cover routes; database errors are logged server-side while generic 500 responses are returned.",
            },
            {
              title: "Security",
              body: "Session-derived identity, CSRF/origin checks on mutating API requests, database-backed rate limits, magic-byte image validation with re-encoding, session-token stripping from auth JSON, explicit public-user DTOs, and block/private-account gating across features.",
            },
            {
              title: "Performance",
              body: "Keyset pagination with capped limits, composite and partial indexes for feeds, comments, notifications, and relationships, GIN/trigram indexes for hashtag search, aggregated counts, cached public profiles with tag invalidation, and Next.js image delivery with responsive sizes and lazy loading.",
            },
            {
              title: "Observability",
              body: "An admin database query monitor records normalized query shapes without parameter values, and the app includes loading and error boundaries plus CI checks (unit, integration, E2E, build).",
            },
          ],
        },
      ],
    },
    {
      id: "results",
      eyebrow: "09 — Results & lessons",
      title: "What shipped and what I would do next",
      blocks: [
        {
          type: "bullets",
          items: [
            "Shipped breadth without microservices: 14 pages, 55 API route handlers, and 19 database tables across 12 migrations in one Next.js application, deployed on Vercel with Neon PostgreSQL and Vercel Blob.",
            "Implemented the product's privacy and safety surface from the start — blocks, private accounts, reports, moderation statuses, soft deletion, admin roles, and audit-friendly ownership checks — instead of bolting them on later.",
            "Built test coverage across unit, integration, and end-to-end layers and wired deployment gating to CI checks.",
          ],
        },
        {
          type: "cards",
          cards: [
            {
              title: "What I learned",
              body: "On a feature-rich app, consistency comes from central rules: deriving identity from sessions, keeping authorization checks close to the data, validating every input, and defining explicit response shapes. Cursor pagination and database constraints prevent whole classes of bugs that are much harder to fix in UI code.",
            },
            {
              title: "What I would improve next",
              body: "Move scheduled-post publishing to a background job instead of lazy publication during reads; add real-time messaging and notifications or a job-backed push channel; add automated accessibility testing; and provide English/Romanian localization for the interface.",
            },
          ],
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/nuvtra-ss.png",
              alt: "Development screenshot of the Nuvtra feed showing the post composer, a post with an image, likes and comments, and a notifications panel.",
              caption:
                "Development screenshot of the authenticated feed: post composer, post interactions, and notifications panel (Romanian UI, sample data from development).",
              width: 1870,
              height: 900,
            },
          ],
        },
      ],
    },
  ],
};
