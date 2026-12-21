import type { Project } from "./types";

export const logotip: Project = {
  slug: "logotip-website",
  name: "Logotip Website",
  tagline:
    "A complete Astro website for a Bacău print & graphics studio — 12 service pages, a filterable portfolio, contact and SEO migration from WordPress.",
  summary:
    "Paid client project. I built a static, Romanian-language website for Logotip Copy Center, a print, personalisation, and advertising studio in Bacău. The Astro site replaces an ageing WordPress presence with 12 service pages, a filterable 12-work portfolio, a 64-text invitation library, local business structured data, and 1,230 legacy redirects to protect existing search traffic.",
  category: "client",
  featured: true,
  order: 4,
  role: "Freelance web developer — requirements, implementation, SEO migration, deployment",
  timeframe: "December 2026",
  status: "Delivered — deployed on Vercel",
  statusDetail:
    "The Astro build is live at logotip-website-astro.vercel.app, currently marked noindex on the Vercel domain. The public www.logotip.ro domain still serves the legacy WordPress site; DNS cutover to the new build is pending client sign-off.",
  cover: {
    src: "/ss/logotip-cover.webp",
    alt: "Logotip website homepage with the Logotip print & graphics logo, Romanian navigation, contact bar, and a hero reading 'Print, personalizare și publicitate în Bacău.' over a photo of printed t-shirts on hangers.",
    caption:
      "The Logotip homepage: contact bar, Romanian navigation, quote CTA, and a hero built around the studio's print and personalisation services. Screenshot from the deployed Astro build.",
    width: 1600,
    height: 900,
  },
  tags: [
    "Astro 7",
    "TypeScript",
    "Tailwind CSS 4",
    "Static site",
    "Technical SEO",
    "Vercel",
  ],
  highlights: [
    "12 typed service pages with grouped product lists, per-service WhatsApp deep links, and a filterable portfolio with lightbox.",
    "Legacy SEO continuity: 1,230 generated 301 redirects, 64 historical invitation texts, structured data, and a 19-URL sitemap.",
    "Static Astro build with self-hosted fonts, build-time responsive images (AVIF/WebP), and no runtime backend.",
  ],
  quickFacts: [
    {
      label: "Type",
      value: "Client presentation & catalogue website (static, Romanian)",
    },
    {
      label: "Client",
      value: "Logotip Copy Center S.R.L. — print & graphics studio, Bacău, founded 2004",
    },
    {
      label: "Scope",
      value: "12 service pages, 12-work portfolio, 64 invitation texts, contact & FAQ",
    },
    {
      label: "SEO migration",
      value: "LocalBusiness/Service/FAQ schema, 19-URL sitemap, 1,230 legacy 301 redirects",
    },
  ],
  stack: [
    {
      category: "Framework & UI",
      items: [
        "Astro 7",
        "TypeScript",
        "Tailwind CSS 4",
        "Lucide icons",
        "Self-hosted Gontserrat fonts",
        "Responsive CSS",
      ],
    },
    {
      category: "Content & SEO",
      items: [
        "Typed data modules (services, portfolio, site)",
        "JSON-LD: WebSite, LocalBusiness, Service, FAQPage, Article, ItemList",
        "Canonical, Open Graph, Twitter metadata",
        "@astrojs/sitemap",
        "robots.txt endpoint",
      ],
    },
    {
      category: "Build & delivery",
      items: [
        "Node 24",
        "sharp image optimization (AVIF/WebP)",
        "Generated vercel.json redirects",
        "_redirects / .htaccess outputs",
        "Vercel",
        "Git",
      ],
    },
  ],
  links: {
    live: "https://logotip-website-astro.vercel.app/",
    liveLabel: "View live deployment",
    sourceNote:
      "Source code is private under the client agreement and is not published publicly.",
  },
  sections: [
    {
      id: "context",
      eyebrow: "01 — Context & client requirements",
      title: "Replacing a legacy WordPress site without losing its search footprint",
      blocks: [
        {
          type: "paragraphs",
          paragraphs: [
            "Logotip is a print, personalisation, and advertising studio in Bacău operating since 2004. Its services range from printing, scanning, and copying to textile printing, event stationery, personalised gifts, stamps, signage, and graphic design. The business runs on custom quotes and direct conversations by phone and WhatsApp rather than online checkout.",
            "The existing WordPress site still ranked for local searches and hosted a long tail of old URLs, including 64 wedding and baptism invitation texts. It also showed visible PHP warnings in the page output and an outdated experience on mobile. The client needed a modern, fast Romanian website that preserved that history while making services and work easy to browse.",
            "The design references and photographic assets were supplied by the client; my responsibility covered the front-end architecture, implementation, information architecture, technical SEO, legacy URL migration, and deployment. The site is deliberately not an e-commerce store: there is no cart, checkout, customer account, or payment flow.",
          ],
        },
        {
          type: "cards",
          cards: [
            {
              title: "Business requirements",
              body: "Present all 12 service categories with clear product lists, show real work in a portfolio, explain how to request a quote, make phone and WhatsApp contact immediate, and keep the site easy to update through typed source data.",
            },
            {
              title: "SEO & migration requirements",
              body: "Keep the www.logotip.ro host and trailing-slash URL policy, recreate high-value legacy addresses, 301-redirect old service and editorial URLs, generate a sitemap, add structured data for the local business and services, and verify Google Search Console.",
            },
            {
              title: "Content requirements",
              body: "Preserve the 64 invitation texts from the old site, publish real contact details, opening hours, address and social profiles, and avoid inventing client names, testimonials, or results for the portfolio.",
            },
            {
              title: "Non-goals",
              body: "No online payments, cart, customer accounts, or booking engine. Quote requests are handled personally by phone, WhatsApp, or the contact details page. Legal pages are published as noindex templates until the client supplies final text.",
            },
          ],
        },
      ],
    },
    {
      id: "scope",
      eyebrow: "02 — Solution",
      title: "What was delivered",
      blocks: [
        {
          type: "bullets",
          items: [
            "Homepage with contact bar, service grid, company story, reasons to choose Logotip, featured portfolio works, location block, and quote CTA.",
            "Services index and 12 dedicated service pages with typed titles, descriptions, highlights, grouped product lists, images, and pre-filled WhatsApp messages for each service.",
            "Filterable portfolio of 12 works across five categories (textile, gifts, promotional, invitations, stamps) with a native lightbox and keyboard-accessible controls.",
            "Preserved /texte/ library with all 64 invitation texts, plus /despre/, /contact/ (with FAQ and map link), /comunicat-de-presa/, and noindex privacy and cookie policy templates.",
            "Contact and quote paths: phone, WhatsApp deep links with context-aware messages, Google Maps link, opening hours, and a sticky WhatsApp button on every page.",
            "SEO foundation: unique titles and descriptions per page, canonical and Open Graph metadata, structured data, sitemap, robots endpoint, self-hosted fonts, and optimized responsive images.",
          ],
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/logotip-services.webp",
              alt: "Logotip services index page with a purple hero reading 'Servicii de print, personalizare și publicitate' and calls to action for a quote and WhatsApp.",
              caption:
                "The services index introduces the 12 service categories and routes visitors to detailed pages with quote and WhatsApp actions.",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/logotip-service.webp",
              alt: "Logotip service detail hero for print, scanning, and copying with a large purple-and-white headline over a photo of printed notebooks, followed by grouped product lists.",
              caption:
                "Each of the 12 service pages has its own SEO metadata, hero image, description, and grouped list of products and options.",
              width: 1600,
              height: 900,
            },
          ],
        },
      ],
    },
    {
      id: "architecture",
      eyebrow: "03 — Architecture",
      title: "A static Astro site with typed content and generated redirects",
      blocks: [
        {
          type: "paragraphs",
          paragraphs: [
            "The site is a statically generated Astro 7 project deployed to Vercel. Every page is pre-rendered HTML with CSS; small progressive vanilla scripts handle the portfolio category filter, lightbox, mobile menu, and scroll reveal. There is no server runtime, database, or client framework bundle for content pages.",
            "Business data is kept in typed modules under src/data: site.ts owns contact, hours, address, social profiles and legal links; services.ts describes each service with groups, images, tones, icons and highlights; portfolio.ts defines portfolio items and categories; seo.ts stores per-page titles and descriptions; invitation-texts.ts keeps the 64 archived texts. Pages and structured data render from those single sources of truth.",
            "Source images live in src/assets and are transformed by Astro's image pipeline at build time into responsive AVIF/WebP variants with explicit dimensions and lazy loading. The Gontserrat font family is self-hosted as subsetted WOFF2 files with a preload for the primary weight and a local OFL license.",
            "The Vercel deployment is configured in vercel.json with the Astro framework preset, Node 24, npm ci, dist output, trailing slashes, cache headers for hashed assets and fonts, security headers, and 1,230 generated 301 redirects. The same redirect map is also rendered to _redirects and .htaccess for non-Vercel hosts.",
          ],
        },
        {
          type: "table",
          caption:
            "Route map of the delivered site; all public pages are listed in the 19-URL sitemap while legal templates remain noindex.",
          headers: ["Route", "Purpose"],
          rows: [
            ["/", "Homepage: services overview, company story, featured work, location, quote CTA"],
            ["/servicii/", "Services index with links to every service category"],
            ["/servicii/[slug]/", "12 static service pages rendered from typed service data"],
            ["/portofoliu/", "Filterable 12-item portfolio with lightbox"],
            ["/despre/, /contact/, /texte/, /comunicat-de-presa/", "Company, contact + FAQ, 64 invitation texts, press release"],
            ["/politica-de-confidentialitate/, /politica-de-cookies/", "Noindex legal templates pending client copy"],
            ["1,230 legacy URLs", "301 redirects to the closest new page, generated from legacy-redirects.mjs"],
          ],
        },
      ],
    },
    {
      id: "decisions",
      eyebrow: "04 — Technical decisions",
      title: "Key choices and trade-offs",
      blocks: [
        {
          type: "cards",
          cards: [
            {
              title: "Astro static output over another WordPress build",
              body: "Most of the old WordPress site was brochure content that did not need a database or plugin stack. Pre-rendering to static HTML removes PHP runtime warnings, plugin maintenance, and server rendering cost while keeping near-instant page loads and simple Vercel hosting.",
            },
            {
              title: "Redirects as a single generated source of truth",
              body: "legacy-redirects.mjs is the authoritative map from old WordPress URLs to new service pages and anchors. A generator produces the Vercel redirect list, Netlify/Cloudflare _redirects, and Apache .htaccess rules, so changing host does not mean rewriting the migration. The generated output is validated in CI-style scripts.",
            },
            {
              title: "Preserve legacy URLs where content still exists",
              body: "High-value editorial URLs (/servicii/, /despre/, /contact/, /texte/, /comunicat-de-presa/) were recreated at their original addresses instead of redirected, and the 64 invitation texts were migrated into a typed data module so their search value and content remain intact.",
            },
            {
              title: "Typed content modules instead of a CMS",
              body: "For a small brochure site with a handful of services and a stable portfolio, typed modules keep hosting cheap, eliminate admin maintenance, and make content review part of code review. The trade-off is that content updates require a commit and redeploy rather than a browser CMS.",
            },
            {
              title: "Self-hosted fonts and build-time image optimization",
              body: "Subsetting Gontserrat to Latin Extended with Romanian diacritics and serving WOFF2 files from the same origin avoids third-party font requests. Astro image transforms generate AVIF/WebP with width descriptors and explicit dimensions, keeping the image-heavy portfolio fast without manual exports.",
            },
            {
              title: "Structured data generated from the same site data",
              body: "LocalBusiness, WebSite, Service, FAQPage, Article and ItemList JSON-LD are generated from site.ts, services.ts and page content, so the address, phone, hours and services in search metadata cannot drift from what the page displays.",
            },
          ],
        },
      ],
    },
    {
      id: "implementation",
      eyebrow: "05 — Implementation",
      title: "Selected implementation details",
      blocks: [
        {
          type: "bullets",
          items: [
            "Per-service SEO records in src/data/seo.ts keep titles and descriptions aligned with each service's search intent and H1 without duplicating copy in templates.",
            "The portfolio filter and lightbox use progressive enhancement: all items are present in static HTML, filter buttons update aria-pressed and visibility, and the native dialog-based lightbox closes on Escape or backdrop click while locking background scroll.",
            "Context-aware WhatsApp links are generated from a shared helper: general contact, service pages, category CTAs, and the sticky button each open wa.me with a pre-filled Romanian message.",
            "The sitemap integration filters out legal templates and 404 routes; robots.txt is generated as an Astro endpoint; Google Search Console verification is included in the layout head.",
            "Generated redirect artifacts (.htaccess and _redirects) are removed from the Vercel output during postbuild because Vercel consumes vercel.json exclusively, avoiding duplicate/conflicting configuration.",
          ],
        },
        {
          type: "code",
          filename: "legacy-redirects.mjs",
          language: "js",
          caption:
            "Excerpt from the legacy redirect source of truth. `npm run redirects` compiles this map into vercel.json, public/_redirects and public/.htaccess, and the repository includes scripts to verify URL coverage.",
          code: `/**
 * Legacy URL map for the WordPress -> Astro migration.
 * Keep this file as the single source of truth.
 */
export const legacyRedirects = {
  // Service pages that moved under /servicii/
  "/imprimare-scanare-copiere/": "/servicii/print-copiere-scanare/",
  "/stampile/": "/servicii/stampile/",
  "/tablouri-canvas/": "/servicii/tablouri-canvas-postere/",
  "/prelucrare-grafica/": "/servicii/creatie-grafica/",
  "/servicii-aditionale/": "/servicii/alte-servicii/",

  // Invitations and event stationery
  "/invitatii-si-accesorii-de-nunta-si-botez/": "/servicii/invitatii-evenimente/",
  "/invitatii-de-nunta/": "/servicii/invitatii-evenimente/#invitatii-de-nunta",
  "/invitatii-de-botez/": "/servicii/invitatii-evenimente/#invitatii-de-botez",

  // Editorial pages that moved
  "/clientii-si-prietenii-nostri/": "/portofoliu/",
  "/sitemap_index.xml": "/sitemap-index.xml",
  // ...1,230 generated redirect entries in total...
};`,
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/logotip-portfolio.webp",
              alt: "Logotip portfolio page with the heading 'Lucrări care spun povestea ta.', category filters (Toate, Textile, Cadouri, Promoționale, Invitații, Ștampile), and a grid of large photographic work cards.",
              caption:
                "The portfolio renders 12 real client works in a responsive grid; category filters and the lightbox work as progressive enhancement over static HTML.",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/logotip-contact.webp",
              alt: "Logotip contact page showing phone, WhatsApp, address at Str. Libertății nr. 1 in Bacău, opening hours, FAQ accordion, and a location card linking to Google Maps.",
              caption:
                "Contact page: phone, WhatsApp, address, hours, FAQ and a Google Maps link, all rendered from the shared site data module.",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/logotip-mobile-home.webp",
              alt: "Mobile view of the Logotip homepage showing the logo, call and menu buttons, hero with the print and advertising headline, quote CTA, and service tiles.",
              caption:
                "Mobile homepage (390 × 844 viewport): compact header actions, full-width hero, and tappable service tiles.",
              width: 780,
              height: 1688,
              half: true,
            },
            {
              src: "/ss/logotip-mobile-service.webp",
              alt: "Mobile view of a Logotip service page showing the service headline, description, and grouped product lists stacked in a single column.",
              caption:
                "Mobile service page: the same typed content reflows into a readable single-column layout.",
              width: 780,
              height: 1688,
              half: true,
            },
          ],
        },
      ],
    },
    {
      id: "quality",
      eyebrow: "06 — Quality & verification",
      title: "How the delivery was checked",
      blocks: [
        {
          type: "cards",
          cards: [
            {
              title: "Build & type checks",
              body: "The repository includes npm run check (Astro check + TypeScript) and a production Astro build. TypeScript data modules and Astro components are validated at build time, so broken service references or page props fail before deployment.",
            },
            {
              title: "Redirect verification",
              body: "npm run verify:redirects checks that legacy URLs from the exported WordPress sitemaps are covered by the redirect map, and npm run verify:vercel validates the generated Vercel configuration structure. The generated config contains 1,230 redirects, below Vercel's 2,048 limit.",
            },
            {
              title: "Deployment verification",
              body: "On the live Vercel deployment I verified HTTP 200 responses for the homepage, services index, service detail, portfolio, and contact pages; the sitemap lists 19 public URLs, and robots.txt resolves. Responsive desktop and 390 px mobile screenshots were captured for this case study.",
            },
            {
              title: "Accessibility foundations",
              body: "Semantic landmarks, a skip link, visible focus styles, aria-pressed filter buttons, native dialog-based lightbox with Escape handling, descriptive alt text, and reduced-motion support are built into the layout and components.",
            },
            {
              title: "No unverified metrics",
              body: "No traffic, ranking, or conversion improvements are claimed: the new build is not yet serving the public domain, and no analytics ID is configured in the code. The measurable facts are page counts, redirect coverage, and verified routes.",
            },
          ],
        },
      ],
    },
    {
      id: "results",
      eyebrow: "07 — Results & delivered outcomes",
      title: "What the client received",
      blocks: [
        {
          type: "bullets",
          items: [
            "A complete, production-ready Astro website covering 12 service pages, a filterable portfolio of 12 works, the 64-text invitation library, about, contact/FAQ, press release, and legal templates.",
            "A documented SEO migration: 1,230 legacy 301 redirects generated from a single map, preserved high-value URLs, a 19-URL sitemap, per-page metadata, and LocalBusiness/Service/FAQ/Article/ItemList structured data.",
            "A maintainable codebase with typed content modules, generated redirect artifacts for Vercel, Netlify, and Apache hosts, self-hosted fonts, optimized responsive images, and deployment documentation.",
          ],
        },
        {
          type: "callout",
          title: "Current deployment status",
          tone: "info",
          body: "The new site is live on its Vercel deployment (noindex while the public domain is pending) and returns 200 for the pages linked in this case study. The legacy WordPress site is still what www.logotip.ro currently serves; the final DNS cutover, Search Console re-submission, and replacing the noindex legal templates with client-approved copy remain with the client.",
        },
        {
          type: "cards",
          cards: [
            {
              title: "What I learned",
              body: "A website replacement is as much a content and URL migration as a build. Treating redirects, preserved URLs, structured data, and typed content as first-class deliverables made the project reviewable and reduced the risk of losing years of accumulated search history.",
            },
            {
              title: "What I would improve next",
              body: "Add a small browser-based smoke test suite for redirects and key pages in CI, connect a consent-friendly analytics property after launch, and add real screenshots of the old site's Search Console performance once the client provides access.",
            },
          ],
        },
      ],
    },
  ],
};
