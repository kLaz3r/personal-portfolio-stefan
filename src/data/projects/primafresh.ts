import type { Project } from "./types";

export const primafresh: Project = {
  slug: "primafresh-website",
  name: "PrimaFresh Website",
  tagline:
    "A fresh-produce catalogue and lead-generation website for a Bacău supplier — 47 products, search, WhatsApp ordering, and a B2B enquiry flow with no cart.",
  summary:
    "Paid client project. I built a Romanian-language Astro website for PrimaFresh, a fresh fruit and vegetable supplier in Bacău. Instead of forcing an online-store pattern onto a business that confirms orders personally, the site pairs a 47-product catalogue, diacritic-insensitive search, product detail pages, and WhatsApp/email ordering with a dedicated B2B enquiry page — no cart, checkout, or accounts.",
  category: "client",
  featured: true,
  order: 5,
  role: "Freelance web developer — requirements, UI implementation, content modelling, SEO, deployment",
  timeframe: "August – September 2026",
  status: "Live",
  statusDetail:
    "Live at primafresh.ro (verified 200). Romanian-language catalogue and lead-generation site; orders are confirmed by WhatsApp, email, or phone rather than an online checkout.",
  cover: {
    src: "/ss/primafresh-cover.webp",
    alt: "PrimaFresh homepage with the headline 'Tu alegi. Noi avem grijă să ajungă proaspăt la tine.', WhatsApp order and product buttons, trust badges, and a photo collage of fresh strawberries, tomatoes, apples, and other produce.",
    caption:
      "The PrimaFresh homepage: Romanian hero with WhatsApp ordering CTA, trust points, and real produce photography. Screenshot from the live site at primafresh.ro.",
    width: 1600,
    height: 900,
  },
  tags: [
    "Astro 7",
    "TypeScript",
    "Tailwind CSS 4",
    "Content Collections",
    "Motion",
    "Technical SEO",
    "Vercel",
  ],
  highlights: [
    "47 products in 4 categories modelled as a Zod-validated Astro content collection with build-time optimized images.",
    "Client-side diacritic-insensitive search, product detail pages, and WhatsApp deep links with product-specific pre-filled messages.",
    "B2B enquiry page that composes a structured order/quote email in the browser, plus local SEO structured data and 55 sitemap URLs.",
  ],
  quickFacts: [
    {
      label: "Type",
      value: "Client product catalogue & lead-generation website (static, Romanian)",
    },
    {
      label: "Client",
      value: "PrimaFresh — fresh fruit & vegetable supplier, Bacău",
    },
    {
      label: "Catalogue",
      value: "47 products across 4 categories (YAML content collection + Zod schema)",
    },
    {
      label: "Ordering model",
      value: "WhatsApp deep links, mailto order builder, B2B enquiry form — no cart or checkout",
    },
  ],
  stack: [
    {
      category: "Framework & UI",
      items: [
        "Astro 7 (static output)",
        "TypeScript",
        "Tailwind CSS 4",
        "Motion (scroll reveals)",
        "Base UI / shadcn-style components",
        "Lucide icons",
        "Self-hosted fontsource fonts",
      ],
    },
    {
      category: "Content & data",
      items: [
        "Astro Content Collections (glob loader)",
        "Zod content schema",
        "YAML product entries",
        "Typed categories and site config",
      ],
    },
    {
      category: "SEO & conversion",
      items: [
        "Per-page canonical / Open Graph / Twitter metadata",
        "@astrojs/sitemap",
        "JSON-LD: Organization, WebSite, GroceryStore, Product, BreadcrumbList, FAQPage",
        "dataLayer event hooks",
        "WhatsApp & mailto deep links",
      ],
    },
    {
      category: "Build & delivery",
      items: [
        "Vercel",
        "sharp image optimization via astro:assets",
        "pnpm",
        "Git",
      ],
    },
  ],
  links: {
    live: "https://primafresh.ro/",
    liveLabel: "Visit live website",
    sourceNote:
      "Source code is private under the client agreement and is not published publicly.",
  },
  sections: [
    {
      id: "context",
      eyebrow: "01 — Context & client requirements",
      title: "Selling fresh produce without pretending to be an online supermarket",
      blocks: [
        {
          type: "paragraphs",
          paragraphs: [
            "PrimaFresh is a fresh fruit and vegetable supplier serving customers in Bacău and nearby localities. Its written brief described the website's job as a digital product catalogue, a trust-building brand site, and a lead-generation channel whose primary conversion is a WhatsApp conversation, with email, phone, and B2B quote requests as secondary conversions.",
            "The brief was unusually explicit about what not to build: no shopping cart, checkout, customer accounts, wishlist, payment gateway, or order management. Fresh-produce prices and availability change with season and supply, so promising fixed online checkout totals would misrepresent how the business actually operates.",
            "The customer journey was therefore: discover → browse products → build trust → contact PrimaFresh → confirm order → delivery. Mobile mattered from the start because much of the traffic would arrive from Facebook, Instagram, Google, and WhatsApp links; the site also needed local SEO foundations and Romanian content throughout.",
          ],
        },
        {
          type: "cards",
          cards: [
            {
              title: "Catalogue requirements",
              body: "A structured product catalogue with categories, product detail pages, origin/producer/availability metadata, product photography, and search that handles Romanian names and missing diacritics.",
            },
            {
              title: "Conversion requirements",
              body: "A prominent WhatsApp ordering CTA with a product-specific pre-filled message on every product, a mailto order composer as a fallback, a persistent mobile WhatsApp bar, and a B2B landing page with a structured enquiry flow.",
            },
            {
              title: "Content & trust",
              body: "Freshness and local-producer messaging, how ordering works in four steps, delivery area, FAQ, contact details, business terms, and disclaimers that prices and availability are confirmed before an order.",
            },
            {
              title: "Technical constraints",
              body: "Fast static hosting on Vercel, maintainable product data that a developer can edit without a heavy CMS, build-time image optimization, local SEO metadata and structured data, and no e-commerce infrastructure.",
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
            "Homepage: hero with WhatsApp and catalogue CTAs, trust bar, reasons to choose PrimaFresh, category grid, weekly basket promotion, featured product grid, local-produce section, ordering steps, WhatsApp order block, B2B callout, FAQ, and footer.",
            "Catalogue at /produse: all 47 products grouped into Legume (17), Fructe (23), Verdețuri (4), and Cartofi și rădăcinoase (3), with category anchors, per-category WhatsApp order buttons, and product cards showing price-on-request, availability, product photo, WhatsApp CTA, and details link.",
            "47 statically generated product pages at /produs/[slug]/ with breadcrumb, image gallery, description, category, producer (when supplied), availability, order card with WhatsApp and email CTAs, price/availability disclaimer, related products, and Product/BreadcrumbList structured data.",
            "Client-side search at /cauta/ that normalizes Romanian diacritics and filters products by name, description, or category, updating the result count and empty state without a backend.",
            "B2B landing page at /pentru-afaceri/ with supply benefits, collaboration process, structured enquiry form that composes an email to comenzi@primafresh.ro, success state, and direct WhatsApp alternative.",
            "Supporting pages: /despre-noi/, /contact/, /intrebari-frecvente/, /termeni-si-conditii/, plus a sticky mobile WhatsApp order bar and per-page SEO metadata.",
          ],
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/primafresh-catalog.webp",
              alt: "PrimaFresh product catalogue page in Romanian showing the 'Legume proaspete' category heading, intro text, WhatsApp order button, and a four-column grid of pepper and vegetable product cards with photos and prices shown as 'Preț la cerere'.",
              caption:
                "The catalogue groups all 47 products by category. Each card is a lead-generation card: product photo, name, 'Preț la cerere', availability, a pre-filled WhatsApp order link, and a details link — no add-to-cart controls.",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/primafresh-product.webp",
              alt: "PrimaFresh product page for Căpșuni showing a large strawberry photo gallery, 'Preț la cerere', category and seasonal availability, description, and a WhatsApp and email order card.",
              caption:
                "Product detail pages combine a real photo gallery, structured metadata, WhatsApp and email order actions, a price/availability disclaimer, and related products.",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/primafresh-search.webp",
              alt: "PrimaFresh search page with the query 'rosii' typed into the search field, a result count of '3 produse găsite', and three matching product cards.",
              caption:
                "Search runs entirely in the browser: typing 'rosii' (without diacritics) matches 'Roșii', 'Roșii ciorchine', and other relevant entries and updates the count live.",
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
      title: "Static pages over a typed YAML product collection",
      blocks: [
        {
          type: "paragraphs",
          paragraphs: [
            "PrimaFresh is a statically generated Astro 7 site. Product content is modelled as an Astro content collection loaded from YAML files under src/content/products, with a Zod schema that validates name, category, description, price, unit, origin, optional producer, local/seasonal flags, availability enum, featured flag, main image and gallery. Adding a product means adding a YAML entry and image, then rebuilding — there is no database or runtime CMS.",
            "Category definitions, site contact details, and shared ordering messages live in typed data and helper modules. Product pages are generated with getStaticPaths, related products are selected at build time, and every product page emits Product and BreadcrumbList JSON-LD alongside the site-wide Organization, WebSite, and GroceryStore schema.",
            "Interactive behaviour is kept small and deliberate. A Motion-based reveal script animates sections on scroll while respecting prefers-reduced-motion; the search page filters pre-rendered product cards with a vanilla script; the B2B form composes a mailto link in the browser; and click handlers push dataLayer events (product_view, search, whatsapp_click, email_click, b2b_form_submit, phone_click) when a tag manager is attached.",
            "Product images are optimized at build time with astro:assets into responsive widths, and fonts (Geist, Montserrat, Dancing Script) are self-hosted through Fontsource packages. Tailwind CSS 4 provides the brand tokens for the dark green, fresh green, white, and produce-photo visual language defined in the brief.",
          ],
        },
        {
          type: "table",
          caption:
            "Delivered routes and conversion surfaces; the sitemap contains 55 URLs (8 static pages plus 47 product pages).",
          headers: ["Route", "Purpose"],
          rows: [
            ["/", "Homepage with hero, trust, categories, weekly basket, featured products, ordering steps, B2B CTA, FAQ"],
            ["/produse/", "Full catalogue grouped into four categories"],
            ["/produs/[slug]/", "47 statically generated product detail pages with order card and structured data"],
            ["/cauta/", "Client-side, diacritic-insensitive product search"],
            ["/pentru-afaceri/", "B2B supply landing page and mailto-composed enquiry form"],
            ["/contact/, /despre-noi/, /intrebari-frecvente/, /termeni-si-conditii/", "Contact details, company story, FAQ, terms"],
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
              title: "No cart or checkout — deep links instead",
              body: "The brief's core conversion is a WhatsApp conversation, so every product card and page links to wa.me with a product-specific pre-filled Romanian message. Email ordering uses a pre-filled mailto body with product placeholders. This removes payment, inventory, and account complexity while matching how the business confirms availability and delivery.",
            },
            {
              title: "YAML content collection over a hosted CMS",
              body: "Astro content collections with a Zod schema give structured, validated product data with less operational overhead than a separate CMS or database. The trade-off is that the client cannot edit products in a browser; updates are made in the repository and redeployed, which fits the small, stable catalogue maintained with the developer.",
            },
            {
              title: "Client-side search over a search service",
              body: "With 47 products, shipping a pre-rendered catalogue and filtering it in the browser is faster and simpler than a search backend. Normalizing text with NFD and stripping combining marks lets visitors type 'rosii' and still find 'Roșii'; the page also works as a normal catalogue if JavaScript is unavailable.",
            },
            {
              title: "Mailto B2B form over a server endpoint",
              body: "The B2B enquiry form builds a structured email in the browser and opens the visitor's mail client addressed to comenzi@primafresh.ro, then shows a success panel with a WhatsApp fallback. It avoids spam, form-delivery services, and backend infrastructure, at the cost of relying on the visitor having a configured mail client.",
            },
            {
              title: "Price-on-request presentation",
              body: "The brief warned that produce prices change with season and supply. Product cards display 'Preț la cerere' plus an availability status and a clear disclaimer that price and availability are confirmed before ordering, avoiding stale fixed prices and implying no checkout commitment.",
            },
            {
              title: "Static-first performance and local SEO",
              body: "Pre-rendered pages, build-time responsive images, self-hosted fonts, and small vanilla scripts keep the site fast on mobile. Local SEO is handled with per-page metadata, a 55-URL sitemap, Romanian URLs, GroceryStore/Product/FAQ structured data, and content built around Bacău and nearby localities.",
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
            "Product availability is an enum (Disponibil, Disponibilitate limitată, Sezonier, Indisponibil momentan); unavailable products switch their primary CTA to a general contact message instead of a product order link.",
            "Product-specific WhatsApp messages and mailto order bodies are generated from shared helper functions in src/lib/contact.ts so every CTA uses consistent Romanian copy.",
            "The mobile experience keeps WhatsApp ordering one tap away with a sticky bottom bar, a compact header with menu and search, and single-column product cards.",
            "Scroll-reveal animations use Motion's inView once per section and immediately show content when prefers-reduced-motion is enabled.",
            "Click tracking is declarative through data-track attributes read by one delegated listener in the layout, pushing dataLayer events without coupling analytics to individual components.",
          ],
        },
        {
          type: "code",
          filename: "src/pages/pentru-afaceri.astro",
          language: "ts",
          caption:
            "B2B enquiry handling (excerpt): the form collects typed fields, formats a structured Romanian enquiry email, opens the visitor's mail client via mailto, pushes a dataLayer event, and swaps to a success panel with a WhatsApp alternative.",
          code: `form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form as HTMLFormElement);
  const field = (name: string) => String(data.get(name) || '').trim();

  const lines = [
    'Solicitare ofertă B2B PrimaFresh',
    '',
    \`Nume: \${field('nume')}\`,
    \`Companie: \${field('companie')}\`,
    \`Telefon: \${field('telefon')}\`,
    \`Email: \${field('email')}\`,
    \`Localitate: \${field('localitate')}\`,
    \`Tip afacere: \${field('tip-afacere')}\`,
    \`Produse: \${field('produse')}\`,
    \`Cantitate estimată: \${field('cantitate')}\`,
    \`Frecvența comenzilor: \${field('frecventa')}\`,
    \`Mesaj: \${field('mesaj')}\`,
    '',
    'Mulțumesc!',
  ];
  const subject = encodeURIComponent('Solicitare ofertă B2B PrimaFresh');
  const body = encodeURIComponent(lines.join('\\n'));
  window.location.href = \`mailto:comenzi@primafresh.ro?subject=\${subject}&body=\${body}\`;

  if (window.dataLayer && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: 'b2b_form_submit', source: 'b2b-page' });
  }
  form.classList.add('hidden');
  success.classList.remove('hidden');
});`,
        },
        {
          type: "images",
          images: [
            {
              src: "/ss/primafresh-b2b.webp",
              alt: "PrimaFresh B2B page in Romanian headed 'Aprovizionare cu fructe și legume pentru afacerea ta.' with quote and WhatsApp buttons, followed by collaboration benefits and process sections.",
              caption:
                "The B2B landing page speaks directly to shops, restaurants, and HoReCa buyers with a dedicated quote path and WhatsApp alternative.",
              width: 1600,
              height: 900,
            },
            {
              src: "/ss/primafresh-mobile-home.webp",
              alt: "Mobile view of the PrimaFresh homepage showing the logo, search and menu icons, centered hero copy, WhatsApp order and catalogue buttons, trust points, produce photos, and a sticky bottom WhatsApp order bar.",
              caption:
                "Mobile homepage (390 × 844 viewport): centered hero, full-width CTAs, and a persistent bottom WhatsApp order bar.",
              width: 780,
              height: 1688,
              half: true,
            },
            {
              src: "/ss/primafresh-mobile-catalog.webp",
              alt: "Mobile view of the PrimaFresh catalogue showing the 'Legume proaspete' category heading, introductory text, a WhatsApp order button, and a large product card for Ardei with photo, price-on-request, availability, and order button.",
              caption:
                "Mobile catalogue: category intro, full-width order CTA, and single-column product cards with large photography.",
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
              title: "Build-time validation",
              body: "Product YAML entries are validated against the Zod content schema at build time, so missing required fields, invalid categories, or unsupported availability values fail the Astro build instead of reaching production. Product and category routes are statically generated from that data.",
            },
            {
              title: "Live route verification",
              body: "On the live site at primafresh.ro I verified HTTP 200 responses for the homepage, catalogue, product detail, B2B, search, and mobile views; the sitemap lists 55 URLs (47 product pages plus 8 static pages). The search query 'rosii' returned 3 matching products without diacritics.",
            },
            {
              title: "Conversion links",
              body: "WhatsApp links point to wa.me/40774447444 with encoded Romanian messages; email links target comenzi@primafresh.ro and contact@primafresh.ro; phone links use tel:+40774447444. Unavailable products route to a general contact message instead of an order CTA.",
            },
            {
              title: "Accessibility & responsiveness",
              body: "Semantic headings and landmarks, labelled search and form controls, descriptive image alt text, visible focus states, reduced-motion handling in the reveal script, and screenshots at 390 px mobile and 1600 px desktop verified responsive layouts.",
            },
            {
              title: "Honest metrics",
              body: "No traffic, order, or conversion results are claimed. The dataLayer event hooks are ready for Tag Manager, but no analytics container or measurement ID is shipped in the repository, so no performance data exists to report.",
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
            "A live, mobile-first Romanian website at primafresh.ro with a 47-product catalogue across four categories, 47 dedicated product pages, client-side search, and B2B, contact, about, FAQ, and terms pages.",
            "A conversion flow matched to the business: product-specific WhatsApp deep links, email order builders, a persistent mobile WhatsApp CTA, and a structured B2B enquiry form — with no cart, checkout, or account system to maintain.",
            "A maintainable content model: products are validated YAML entries with build-time optimized images, structured data, and a 55-URL sitemap for local SEO.",
          ],
        },
        {
          type: "callout",
          title: "Delivered scope note",
          tone: "info",
          body: "The brief listed a CMS, conversion tracking, and legal pages as part of the full programme. In the delivered build, product management is file-based through Astro content collections, analytics tracking is wired as dataLayer events awaiting a Tag Manager container, and a terms page is published while the brief's full privacy/cookie legal set remains a client/legal follow-up.",
        },
        {
          type: "cards",
          cards: [
            {
              title: "What I learned",
              body: "The most useful engineering decision was respecting the business model instead of defaulting to e-commerce patterns. Designing every product surface around a conversation with the supplier kept the build simple, fast, and honest about how fresh-produce ordering works.",
            },
            {
              title: "What I would improve next",
              body: "Connect a Tag Manager/GA4 container so the existing dataLayer events become measurable, add a lightweight visual CMS if the client wants to edit products without a developer, add privacy and cookie policy pages with client-approved legal copy, and consider periodic automated link-checking for WhatsApp and product routes.",
            },
          ],
        },
      ],
    },
  ],
};
