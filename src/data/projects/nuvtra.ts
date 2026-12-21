import type { Project } from "./types";

export const nuvtra: Project = {
  slug: "nuvtra",
  name: "Nuvtra",
  tagline:
    "A full-stack social platform with handle-based auth, feeds, messaging, Creator Studio, moderation, and read-only guest browsing.",
  summary:
    "Nuvtra is a self-contained social network built with Next.js 15, TypeScript, PostgreSQL, Drizzle ORM, Better Auth, and Vercel Blob. It covers handle-based accounts, posts and media uploads, follows, likes, comments, notifications, direct messages, stories, search, moderation, creator analytics, and a PWA shell without relying on an external auth provider.",
  category: "personal",
  flagship: false,
  featured: true,
  order: 2,
  role: "Full-stack developer",
  timeframe: "2024 – Present",
  status: "Live demo",
  statusDetail:
    "Deployed on Vercel with a Neon PostgreSQL database and Vercel Blob storage. The UI copy is in Romanian. Visitors can browse the public feed, posts, profiles, and search in a read-only guest mode, or create an account with a handle and password (no email required) to post and interact.",
  cover: {
    src: "/ss/nuvtra-cover.webp",
    alt: "Nuvtra authenticated feed in Romanian showing the story tray, post composer, For You and Following tabs, a photo post from Maya Popescu, trending hashtags, follow suggestions, and the icon navigation rail.",
    caption:
      "The authenticated feed: story tray, composer, For You/Following tabs, photo posts, trending hashtags, follow suggestions, and the responsive icon sidebar. Screenshot from the deployed app with demo data.",
    width: 1600,
    height: 900,
  },
  tags: [
    "Next.js 15",
    "TypeScript",
    "PostgreSQL",
    "Drizzle ORM",
    "Better Auth",
    "Vercel Blob",
    "PWA",
  ],
  highlights: [
    "Handle-based Better Auth accounts, HTTP-only sessions, read-only guest browsing, and server-derived authorization on every route.",
    "57 route handlers, 19 PostgreSQL tables across 12 migrations, cursor pagination, and database-backed rate limiting.",
    "Feeds, multi-image posts, comments, follows, DMs, stories, notifications, Creator Studio, admin moderation, and a PWA shell.",
  ],
  quickFacts: [
    { label: "Type", value: "Full-stack social networking platform (Romanian UI)" },
    { label: "Database", value: "PostgreSQL (Neon) via Drizzle ORM — 19 tables, 12 migrations" },
    { label: "API surface", value: "57 Next.js route handlers and 14 App Router pages" },
    { label: "Auth & access", value: "Better Auth handle/password sessions + read-only guest mode" },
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
        "PWA manifest + service worker",
      ],
    },
    {
      category: "Backend & auth",
      items: [
        "Better Auth (handle + password)",
        "Next.js Route Handlers",
        "Zod",
        "@t3-oss/env-nextjs",
        "Database-backed rate limiting",
        "Same-origin CSRF checks",
        "Server-Sent Events change stream",
        "Vercel Cron",
      ],
    },
    {
      category: "Data & storage",
      items: [
        "PostgreSQL (Neon)",
        "Drizzle ORM / Drizzle Kit",
        "Vercel Blob",
        "sharp image re-encoding",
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
            "That constraint shaped the architecture: accounts are identified by a permanent handle and authenticated by self-hosted Better Auth in the same PostgreSQL database, media is validated and re-encoded by an authenticated server route before going to Vercel Blob, and every feature is implemented in one Next.js codebase with explicit server-side authorization. Visitors can also browse public content read-only without creating an account.",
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
              title: "Accounts, profiles & guest browsing",
              body: "Handle and password sign-up/sign-in with persistent HTTP-only sessions, editable display name, bio, country and avatar, private-account toggle, verified badges managed server-side, account data export and deletion — plus read-only guest browsing of public feeds, posts, profiles, and search.",
            },
            {
              title: "Posts, social graph & discovery",
              body: "Text and multi-image posts (up to four images), optimistic likes, paginated comments, follow/unfollow, mentions and hashtags, bookmarks, collections, pinned posts, 24-hour stories, For You/Following feeds, trending topics, debounced people/post search, and follow suggestions.",
            },
            {
              title: "Messaging, notifications & creator tools",
              body: "1:1 direct messages with unread counts and read-state tracking, a floating desktop DM panel, in-app notifications for likes, comments, follows, mentions and messages, Creator Studio totals, a 14-day audience chart, and per-post unique views, likes, comments, and bookmarks.",
            },
            {
              title: "Safety, admin & operations",
              body: "Reports, blocks, moderation status filtering, soft deletion, role-protected admin dashboard with report queue and user management, a normalized database query monitor, drafts and scheduled posts (API-managed, published by a Vercel Cron job), and a production PWA service worker.",
            },
          ],
        },
        {
          type: "callout",
          title: "Deliberate constraints and non-goals",
          tone: "info",
          body: "UI copy is Romanian only. Accounts have no user-facing email, so email verification, password reset, and OAuth are not implemented. Direct messages use visibility-aware polling while notifications combine polling with a short-lived Server-Sent Events change stream; there is no WebSocket layer. Reports, blocks, drafts, and scheduled posts are API-backed, with report/block and draft/scheduling UI not yet built.",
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
            "A visitor lands on the For You feed in guest mode and can read public posts, comments, profiles, stories, trending topics, and search results. A guest banner explains that signing in unlocks posting, liking, commenting, saving, following, and messaging; public APIs return explicit public DTOs while mutation routes reject guests with 401.",
            "A new account is created with a unique handle, display name, country, password, and optional bio — no email address is requested on the client. Better Auth's required email column is filled internally with a synthetic `<hex-handle>@nuvtra.local` value that is never shown or editable. Once signed in, the feed has two tabs: Pentru tine (For You) and Urmărești (Following). The For You feed ranks posts by hashtags drawn from content the user has liked, saved, or seen from followed accounts, while both feeds load more posts through cursor-based infinite scroll.",
            "From the composer, a user can publish text and up to four images. They can like, comment, save, share, pin, edit, or soft-delete their own posts; follow other accounts; and receive in-app notifications for likes, comments, follows, mentions, and messages. Profiles collect posts, follower/following lists, country, and bio; search returns users and posts; messages provide 1:1 threads with unread counts and a floating desktop panel; stories expire after 24 hours; collections organize saved posts. Creators get the Creator Studio dashboard, and admins get a protected area for platform stats, reports, user verification/roles, soft deletion, and database query monitoring.",
          ],
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/nuvtra-feed.webp",
              alt: "Nuvtra For You feed in Romanian showing a photo post of a cat, hashtags, like and comment controls, trending topics, follow suggestions, and the right-hand navigation rail.",
              caption:
                "The For You feed with a photo post, hashtag links, optimistic like/comment controls, trending topics, and follow suggestions (Romanian UI, demo data).",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/nuvtra-profile.webp",
              alt: "Nuvtra profile page for @stefan_nasturas showing the avatar, Romania country label, follower counts, bio, and the user's posts.",
              caption:
                "Profiles show handle, country, follower/following counts, bio, and paginated posts; profile URLs accept either the user id or handle.",
              width: 1600,
              height: 900,
            },
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "sequence",
            id: "nuvtra-auth-flow",
            title: "Handle sign-in and authenticated request flow",
            caption:
              "Simplified authentication sequence based on the repository's README, middleware, and auth route handler.",
            summary:
              "The client maps the handle to a synthetic internal email address and posts credentials to the rate-limited Better Auth route. Better Auth verifies the password hash against PostgreSQL and sets an HTTP-only session cookie. Later requests validate the session server-side before route handlers query the database, while guest requests use nullable-viewer public DTOs.",
            actors: ["Browser", "Next.js API", "Better Auth", "PostgreSQL"],
            messages: [
              {
                step: 1,
                from: "Browser",
                to: "Next.js API",
                label:
                  "Map handle to <hex-handle>@nuvtra.local and POST /api/auth/sign-in/email with password",
              },
              {
                step: 2,
                from: "Next.js API",
                to: "PostgreSQL",
                label: "Rate-limit buckets: per handle/email and per IP",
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
                label:
                  "Set-Cookie with HTTP-only session cookie (session token stripped from JSON body)",
                response: true,
              },
              {
                step: 6,
                from: "Browser",
                to: "Next.js API",
                label:
                  "Authenticated request (for example POST /api/posts/create) with session cookie",
              },
              {
                step: 7,
                from: "Next.js API",
                to: "PostgreSQL",
                label:
                  "Validate session, authorize ownership/blocks/privacy, then read or write data",
              },
              {
                step: 8,
                from: "Next.js API",
                to: "Browser",
                label:
                  "JSON response with explicit user-controlled DTO or consistent error payload",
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
              "Simplified system diagram: browser, Vercel-hosted Next.js app, middleware, feature and auth route handlers, PostgreSQL, Vercel Blob, and a Vercel Cron job.",
            summary:
              "The browser communicates over HTTPS with a single Next.js deployment on Vercel. Middleware gates pages by session cookie, allows public read-only routes for guests, and rejects cross-site mutating API requests. Route handlers derive the user from the session (or treat the viewer as null for guests), call the Better Auth handler, validate inputs with Zod, access PostgreSQL through Drizzle, and store validated images in Vercel Blob. A Vercel Cron job publishes due scheduled posts, and a service worker caches the app shell for offline use.",
            columns: [
              {
                title: "Browser",
                subtitle: "Next.js client UI",
                nodes: [
                  {
                    title: "App Router pages",
                    detail:
                      "Feed, post detail, profile, search, messages, saved, Creator Studio, admin, settings, auth, followers/following",
                  },
                  {
                    title: "Client interactions",
                    detail:
                      "Optimistic likes, debounced search, infinite scroll, visibility-aware polling + SSE notification change stream",
                  },
                  {
                    title: "PWA service worker",
                    detail:
                      "public/sw.js caches the app shell and static runtime assets; unregistered in development",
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
                      "Session-cookie gate for protected pages; whitelists public read-only routes; same-origin checks for mutating API requests",
                  },
                  {
                    title: "Server Components + Route Handlers",
                    detail:
                      "57 route handlers covering posts, social graph, messages, stories, collections, notifications, creator, admin, cron",
                  },
                  {
                    title: "Better Auth handler",
                    detail:
                      "/api/auth/[...all] with rate limits, handle-to-synthetic-email mapping, and session-token stripping",
                  },
                  {
                    title: "Upload & stream routes",
                    detail:
                      "/api/upload: auth, MIME/size allow-list, magic-byte check, sharp re-encode, then put to Blob; /api/notifications/stream: short-lived SSE change events",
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
                      "19 tables via Drizzle ORM; unique and check constraints, cursor and GIN indexes",
                  },
                  {
                    title: "Vercel Blob",
                    detail:
                      "Public image URLs referenced by posts, stories, and avatars",
                  },
                  {
                    title: "Vercel Cron",
                    detail:
                      "/api/cron/publish-scheduled runs every minute with CRON_SECRET and publishes due drafts/scheduled posts",
                  },
                ],
              },
            ],
            flows: [
              "HTTPS: browser → middleware → pages and route handlers on Vercel; guests are allowed on /, /feed, /search, /post/:id, /user/:id, and public read APIs.",
              "Auth: Better Auth reads and writes sessions, accounts, and users in PostgreSQL; responses set HTTP-only cookies and strip session tokens from JSON bodies.",
              "Data: feature route handlers query PostgreSQL through Drizzle with server-derived user ids (or nullable viewer for guests) and Zod-validated payloads.",
              "Media: browser sends multipart form data to /api/upload; the server validates and re-encodes the image, uploads it to Vercel Blob, and stores the URL in PostgreSQL; removed media blobs are cleaned up.",
              "Async work: notifications and unread counts poll on a visibility-aware schedule and subscribe to /api/notifications/stream for refetch signals; the cron route publishes due scheduled posts.",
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
              title: "Self-hosted Better Auth with permanent handles",
              body: "Accounts are identified by a unique, case-insensitive handle instead of an email address. Better Auth still requires an email column, so the server maps each handle to a synthetic internal <hex-handle>@nuvtra.local address that is never exposed or editable. Sessions, accounts, and users live in the same PostgreSQL database through Drizzle, so the app needs no third-party auth domain or paid service. Identity is always derived from the server-validated session, and the auth route strips session tokens from JSON responses while preserving Set-Cookie headers.",
            },
            {
              title: "Guest browsing as a first-class read-only mode",
              body: "Guests are simply requests without a session cookie — there is no anonymous database user. Middleware whitelists public read routes, public APIs accept a nullable viewer and hide private, deleted, or moderated content, and guest UI locks mutations behind sign-in prompts while APIs return 401. This lets recruiters and visitors explore the product immediately without weakening access control.",
            },
            {
              title: "Server-side authorization and explicit DTOs",
              body: "API routes never trust client-supplied user ids. Ownership checks, block relationships, and private-account gates are applied across feeds, search, post detail, comments, likes, follows, saves, collections, stories, views, and messaging, and public profiles are returned through explicit DTOs instead of raw user rows; post DTOs strip internal moderation and scheduling fields.",
            },
            {
              title: "Keyset cursor pagination over offset pages",
              body: "Feeds, comments, search, saved posts, collections, and messages paginate with a base64url cursor over (timestamp, id) rather than OFFSET. This keeps pages stable when new rows arrive during infinite scroll, and parseLimit caps page sizes (default 10, max 30).",
            },
            {
              title: "Database-backed rate limiting",
              body: "A fixed-window limiter is implemented as one atomic INSERT ... ON CONFLICT DO UPDATE per request in PostgreSQL, keyed by a SHA-256 hash of scope, identifier, and client IP. It avoids an extra Redis dependency and applies to auth, post creation, comments, uploads, messages, likes, follows, blocks, reports, and view tracking, with opportunistic cleanup of expired buckets.",
            },
            {
              title: "Defense in depth for image uploads",
              body: "The upload route checks MIME type and a 4 MB size limit, detects the real image type from magic bytes, rejects oversized dimensions or pixel counts, re-encodes with sharp (stripping EXIF/GPS metadata), and only then uploads to Vercel Blob. Managed blobs are deleted when media is removed or accounts/posts are deleted. Client-side checks are treated as UX, not security.",
            },
            {
              title: "Caching and aggregated counts",
              body: "Public profile identity and follower counts use unstable_cache with a 60-second revalidation window and tag invalidation on mutations. Feeds aggregate like and comment counts in SQL instead of loading all rows, and public profile lists are paginated.",
            },
            {
              title: "Polling + SSE change signals instead of WebSockets",
              body: "Direct messages use visibility-aware polling (8 s for the open thread, 15 s for conversation lists) and notifications poll every 20 s while visible. A short-lived Server-Sent Events stream (25 s, auto-reconnecting via EventSource) signals when unread notifications change so the UI can refetch sooner, with polling as a fallback. The trade-off is slightly delayed updates in exchange for much simpler serverless infrastructure.",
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
            "Auth rate limits: sign-in is limited per handle and per IP, sign-up has separate stricter buckets, and IP-only buckets prevent bypassing a per-handle limit by rotating identifiers.",
            "Notification lifecycle: partial unique indexes prevent duplicate active like/follow notifications, unliking or unfollowing deletes the notification, and message notifications are updated in place per unread thread.",
            "Data model hardening: database checks for content lengths, self-follow prevention, unique relationships, soft deletion timestamps, and schema-prefixed tables (nuvtra_*) for safe sharing of a database.",
            "Moderation and admin: posts and comments carry moderation_status; reports have statuses and targets; admin routes are role-protected and expose overview stats, report actions, user updates, and a query monitor that stores normalized query shapes without parameters.",
            "Scheduled publishing: a Vercel Cron job calls /api/cron/publish-scheduled every minute with a bearer CRON_SECRET; the handler publishes due scheduled posts.",
            "PWA delivery: public/sw.js caches the app shell and static assets, using network-first for navigations and Next.js assets and cache-first for static files; the worker is disabled in development to avoid stale caches.",
          ],
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/nuvtra-messages.webp",
              alt: "Nuvtra direct messages page in Romanian showing a conversation list with Maya Popescu and a thread of three messages with a message composer and send button.",
              caption:
                "Direct messages: 1:1 conversations with unread counts, cursor-loaded history, read-state tracking, and visibility-aware polling.",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/nuvtra-notifications.webp",
              alt: "Nuvtra notifications panel opened from the sidebar showing message, comment, and like notifications from Maya Popescu.",
              caption:
                "The notifications panel receives in-app changes and offers mark-all-read; unread state also drives badges and the SSE change stream.",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/nuvtra-search.webp",
              alt: "Nuvtra search results page for the query 'fotografie' showing users and posts columns with a matching photo post.",
              caption:
                "Search queries users and posts with cursor pagination and pg_trgm GIN indexes; hashtags link directly into search.",
              width: 1600,
              height: 900,
            },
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
            "The schema is split into twelve ordered SQL migrations, starting from the base auth/social tables and adding hardening constraints, feed features, interactions, creator analytics, moderation, admin roles, rate limits, handle-based accounts, scheduled publishing, and performance/security indexes. Core tables are prefixed with nuvtra_ through Drizzle's table creator.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "er",
            id: "nuvtra-er",
            title: "Core entity relationships",
            caption:
              "Simplified ER diagram of the central Nuvtra tables; collections, collection_post, stories, messages, reports, blocks, views, and rate limits are summarised below.",
            summary:
              "Users author posts, comments, stories, messages, and collections; users follow other users; posts have comments and likes; users save posts and receive notifications. Unique indexes prevent duplicate likes, saves, follows, views, and active notifications.",
            entities: [
              {
                name: "nuvtra_user",
                fields: [
                  "id (PK)",
                  "username (unique handle)",
                  "email (synthetic internal)",
                  "display name / bio / country",
                  "role",
                  "verified",
                  "is_private",
                  "deleted_at",
                ],
              },
              {
                name: "nuvtra_post",
                fields: [
                  "id (PK)",
                  "author_id → user",
                  "content",
                  "media_urls[]",
                  "hashtags[]",
                  "status / scheduled_at",
                  "pinned",
                  "moderation_status",
                ],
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
                fields: ["id (PK)", "user_id → user", "type: LIKE|COMMENT|FOLLOW|MENTION|MESSAGE", "post_id", "is_read", "partial unique indexes"],
              },
              {
                name: "nuvtra_collection",
                fields: ["id (PK)", "user_id → user", "name", "unique(user_id, name)"],
              },
              {
                name: "nuvtra_collection_post",
                fields: ["collection_id → collection", "post_id → post"],
              },
              {
                name: "nuvtra_story",
                fields: ["id (PK)", "author_id → user", "image_url", "caption", "expires_at"],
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
              {
                name: "nuvtra_post_view / profile_view",
                note: "deduplicated per viewer; powers Creator Studio",
                fields: ["id (PK)", "viewer_id → user", "post_id / profile_id", "created_at"],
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
              { from: "nuvtra_collection", to: "nuvtra_collection_post", label: "organizes saved posts (1 → many)" },
              { from: "nuvtra_post", to: "nuvtra_collection_post", label: "appears in (1 → many)" },
              { from: "nuvtra_user", to: "nuvtra_message", label: "sends / receives (1 → many)" },
              { from: "nuvtra_user", to: "nuvtra_block", label: "blocks (1 → many)" },
              { from: "nuvtra_user", to: "nuvtra_report", label: "files (1 → many)" },
              { from: "nuvtra_user", to: "nuvtra_post_view", label: "views posts (1 → many)" },
            ],
          },
        },
        {
          type: "table",
          caption:
            "API route groups selected from the 57 route handlers in src/app/api.",
          headers: ["Route group", "Endpoints"],
          rows: [
            ["Auth & accounts", "/api/auth/[...all], /api/users/* (get, update, delete, export, posts, follows)"],
            ["Posts", "/api/posts/* (create, update, delete, get, feed, detail, pin, publish, save, saved, trending, view)"],
            ["Interactions", "/api/comments/*, /api/like/*, /api/follow/*, /api/followers/*, /api/following/*, /api/follow/suggestions"],
            ["Content & messaging", "/api/messages/*, /api/stories/*, /api/collections/*, /api/notifications/* (get, mark-read, mark-all-read, stream)"],
            ["Discovery & safety", "/api/search/*, /api/reports, /api/blocks, /api/profile/view"],
            ["Admin & creator", "/api/admin/* (overview, reports, moderate, users, db-monitor), /api/creator/analytics"],
            ["Uploads & cron", "/api/upload, /api/cron/publish-scheduled"],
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
              body: "Vitest unit tests cover cursor encoding, hashtag and mention extraction, upload validation, middleware behavior, validation schemas, post DTOs, visibility rules, the database monitor, and React interaction components. Integration tests exercise access control, admin features, creator features, safety features, security features, social features, and social routes against PostgreSQL. A Playwright spec covers end-to-end flows.",
            },
            {
              title: "Error handling",
              body: "Route handlers return consistent JSON errors for auth, validation, conflict, and server failures; unique violations are detected explicitly; loading skeletons and error boundaries cover routes; database errors are logged server-side while generic 500 responses are returned.",
            },
            {
              title: "Security",
              body: "Session-derived identity, CSRF/origin checks on mutating API requests, database-backed rate limits, magic-byte image validation with re-encoding, session-token stripping from auth JSON, synthetic internal emails for handles, explicit public-user DTOs, and block/private-account gating across features.",
            },
            {
              title: "Performance",
              body: "Keyset pagination with capped limits, composite and partial indexes for feeds, comments, notifications, and relationships, GIN/trigram indexes for user/post search and hashtags, aggregated counts, cached public profiles with tag invalidation, and Next.js image delivery with responsive sizes and lazy loading.",
            },
            {
              title: "Observability & offline shell",
              body: "An admin database query monitor records normalized query shapes without parameter values, the app includes loading and error boundaries, and CI checks unit, integration, E2E, and build steps. A production service worker caches the app shell and static assets for offline fallbacks; API data is not cached offline.",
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
            "Shipped breadth without microservices: 14 App Router pages, 57 API route handlers, and 19 database tables across 12 migrations in one Next.js application, deployed on Vercel with Neon PostgreSQL and Vercel Blob.",
            "Implemented the product's privacy and safety surface from the start — read-only guest browsing, blocks, private accounts, reports, moderation statuses, soft deletion, admin roles, and audit-friendly ownership checks — instead of bolting them on later.",
            "Built test coverage across unit, integration, and end-to-end layers and wired deployment gating to CI checks.",
          ],
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/nuvtra-creator.webp",
              alt: "Nuvtra Creator Studio dashboard in Romanian showing totals for followers, profile views, post views, likes, comments, saves, published posts, engagement rate, a 14-day audience growth chart, and per-post analytics rows.",
              caption:
                "Creator Studio aggregates unique views, likes, comments, bookmarks, and a 14-day audience chart from the viewer and interaction tables.",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/nuvtra-guest.webp",
              alt: "Nuvtra guest feed in Romanian with a read-only visitor banner, sign-in and create-account buttons, trending topics, follow suggestions, and public posts.",
              caption:
                "Visitors land in a read-only guest feed with clear sign-in prompts; public posts and profiles stay browsable while mutations require an account.",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/nuvtra-post.webp",
              alt: "Nuvtra post detail page showing a post, comment composer, and a comment from Maya Popescu.",
              caption:
                "Post detail pages show the post, like/comment counts, and an authenticated comment thread.",
              width: 1600,
              height: 900,
            },
          ],
        },
        {
          type: "callout",
          title: "Exploring the live demo",
          tone: "info",
          body: "The live site opens on the public feed in read-only guest mode, so posts, profiles, and search can be inspected without an account. Creating an account needs only a handle, display name, country, and password — no email address — which unlocks posting, liking, commenting, following, messaging, and Creator Studio.",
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
              body: "Add email/password reset and OAuth so accounts are recoverable, move direct messages and notifications to a real-time transport, build UI for reports/blocks and draft/scheduled composition, add automated accessibility testing, and provide English/Romanian localization for the interface.",
            },
          ],
        },
      ],
    },
  ],
};
