export const PROFILE = {
  name: 'Tarun Rajpurohit',
  monogram: 'TR.',
  role: 'Product Engineer · Full-Stack & AI Systems',
  location: 'Ahmedabad, India',
  availability: 'Available for freelance & full-time roles',
  email: 'tarunrajpurohit12@gmail.com',
  cvUrl: './Tarun-Rajpurohit-CV.pdf',
  headlinePrefix: 'I build',
  headlineHighlight: 'AI-powered SaaS',
  headlineSuffix: '& full-stack web apps.',
  bio: 'Product engineer focused on clean UI, scalable APIs, and shipping production systems — from multi-tenant SaaS to custom e-commerce.',
  socials: {
    github: 'https://github.com/tarunrajpurohit',
    linkedin: 'https://www.linkedin.com/in/tarun-rajpurohit-a84991201/',
    x: 'https://x.com/',
  },
};

export const PROJECTS = [
  {
    id: 'travel-crm',
    title: 'Travel CRM',
    category: 'Full-Stack',
    featured: true,
    year: '2026',
    domain: 'travel-crm.app',
    image: './projects/travel-crm.png',
    tagline: 'Full-Stack Travel Operations, Quotation & Accounting Suite',
    highlights: ['4 Role Views', 'SSE Live Chat', 'Gemini AI OCR'],
    description:
      'Engineered a 4-role Travel Operations CRM and public client quotation portal using Next.js 16, TypeScript, Express, and PostgreSQL. Features real-time SSE live chat with customer-safe data isolation, Gemini AI flight ticket and vendor invoice extraction, automated Puppeteer PDF ticketing, WhatsApp Cloud API alerts, and client/vendor/embassy payment ledgers.',
    stack: [
      'Next.js 16',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Gemini AI',
      'WhatsApp Cloud API',
      'SSE',
    ],
    liveUrl: 'https://github.com/',
    repoUrl: 'https://github.com/',
    caseStudy: {
      role: 'Full-Stack Developer (Architecture, Backend API, Database Design, Frontend UI & VPS Deployment)',
      architecture:
        'Monorepo REST API + SSR/CSR Web App (Node.js / Express / TypeScript / PostgreSQL + Next.js 16 / React 19 / shadcn/ui)',
      problem: {
        summary:
          'Travel agencies handling Flights, Hotels, Holidays, and Visas typically juggle fragmented tools: WhatsApp for client chats, spreadsheets for supplier rates, manual PDF editing for tickets, and separate accounting software for payments and vendor dues.',
        painPoints: [
          'Slow quotation turnaround and lost follow-ups',
          'Manual calculation errors in B2C vs. B2B Agent vs. Corporate markups',
          'Zero visibility between Sales, Purchase, and Accounts teams',
          'Exposed internal costs or missed payment reconciliations',
        ],
      },
      solution: {
        summary:
          'Engineered Travel CRM, an end-to-end, role-based operations platform that unifies the entire booking lifecycle — from lead capture to supplier procurement, customer live chat, branded PDF ticketing, and financial settlement ledgers — tailored for 4 distinct roles:',
        roles: [
          {
            name: 'Admin',
            details:
              'Full system visibility, user & role management, Visa Master configuration, database backups, and cross-role analytics dashboards.',
          },
          {
            name: 'Sales',
            details:
              'Enquiry creation, client & reference tracking, follow-up scheduling, pre-booking re-quote Q&A, quotation sharing, and payment term commitments.',
          },
          {
            name: 'Purchase',
            details:
              'Dedicated fulfillment queue, AI-assisted ticket & vendor invoice extraction, Vendor vs. Embassy visa processing, and PNR/ticket issuance.',
          },
          {
            name: 'Accountant',
            details:
              'Installment payment verification, invoice generation, commercial margin ledger, vendor settlements, and Embassy/VFS payment reconciliation.',
          },
        ],
      },
      modules: [
        {
          code: 'A',
          title: 'Multi-Booking Enquiry & Pre-Booking Task Pipeline',
          points: [
            'Supports Flight, Hotel, Holiday Package, and Visa enquiries with FY-based sequential numbering (e.g., FT/2526/1001).',
            'Built-in SLA timers, priority badges, follow-up history, and multi-answer Q&A task threads (Recoat & Quotation pre-booking tasks + post-booking service tasks like Seat/Meal/Baggage/Reissue).',
          ],
        },
        {
          code: 'B',
          title: 'Public Quotation Portal & Real-Time Live Chat (SSE)',
          points: [
            'Generates shareable public quotation links (/quotation/...) for clients with a compact, mobile-responsive itinerary and pricing summary.',
            'Integrated Server-Sent Events (SSE) real-time chat between clients and travel executives, featuring quoted replies, @mentions, file attachments, unread counters, and automatic customer-safe Payment Terms updates.',
          ],
        },
        {
          code: 'C',
          title: 'AI Ticket & Vendor Invoice Automation',
          points: [
            'Uses Google Gemini AI + pdf-parse to extract structured flight itineraries, PNRs, passenger-wise buying rates, and additional charges from uploaded airline PDFs and vendor invoices.',
            'Uses Puppeteer to generate branded Customer and Agent e-ticket PDFs stored and tracked in a searchable Formatted PDF History.',
          ],
        },
        {
          code: 'D',
          title: 'Visa Master, Multi-Type Vendors & Dynamic Client Markup',
          points: [
            'Visa Master: Country-wise configuration for Embassies/Consulates, visa types, issuance formats, biometric/passport/yellow-fever flags, and per-embassy pricing.',
            'Multi-Select Vendors: Vendors can serve multiple booking categories (e.g., both Flight and Visa) with Visa base fees and client-type markup rules.',
            'Automated Markup Engine: Supports Fixed (₹) and Percentage (%) commissions per client type (Customer, Agent, Corporate), auto-populating Buying Cost and Selling Payment Terms during Purchase fulfillment.',
          ],
        },
        {
          code: 'E',
          title: 'Financial, Vendor & Embassy Settlement Ledgers',
          points: [
            'Customer Payments Hub: Multi-installment tracking with Accountant verification workflow (pending → unverified → verified) and automatic client score recalculation.',
            'Vendor & Embassy Ledgers: Tracks supplier payables, partial/full settlements, PDF ledger exports, and a separate Visa Embassy / VFS Ledger so direct embassy fee outflows never mix with vendor accounts.',
          ],
        },
        {
          code: 'F',
          title: 'WhatsApp Cloud API & Automated Backups',
          points: [
            'Integrates Meta WhatsApp Cloud API templates to send instant booking confirmations and dynamic quotation links.',
            'Includes scheduled/on-demand PostgreSQL database backup management for Admins.',
          ],
        },
      ],
      engineering: [
        {
          title: 'Zero-Data-Loss Safe Migration Runner',
          details:
            'Instead of risky ORM auto-sync in production, built an incremental numbered migration runner (schema_migrations tracking table) using idempotent ADD COLUMN IF NOT EXISTS / CREATE TABLE IF NOT EXISTS SQL executed safely on server startup.',
        },
        {
          title: 'Customer-Safe Data Isolation in Real-Time Chat',
          details:
            'Public quotation chat shares the same underlying thread as internal staff chat, but strictly filters out internal #pre-task system events and never exposes buying prices, vendor names, or markup breakdowns to customers.',
        },
        {
          title: 'Production Stability & Error Resilience',
          details:
            'Enforced next(error) across async Express 4 controllers so downstream failures return clean JSON errors instead of hanging until Nginx 504 timeouts. Resolved PostgreSQL parameter type-inference edge cases (uuid vs text[] explicit casting) and added AbortController cleanup on dashboard fetches.',
        },
        {
          title: 'Express Multi-Segment Route Normalization',
          details:
            'Custom router middleware normalizes slash-separated enquiry numbers (FT/2526/1001) so REST endpoints work seamlessly with both raw and URL-encoded paths.',
        },
        {
          title: 'Strict Request Validation & Auth',
          details:
            'Every API endpoint is protected with JWT authentication, role-based middleware (authorizeRoles), and Zod schema validation, paired with a full Bruno API collection and maintained API contract docs.',
        },
      ],
      techStack: [
        {
          group: 'Frontend',
          items: ['Next.js 16 (App Router)', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'shadcn/ui', 'Lucide Icons'],
        },
        {
          group: 'Backend',
          items: ['Node.js', 'Express', 'TypeScript', 'TypeORM', 'Zod', 'Multer'],
        },
        {
          group: 'Database',
          items: ['PostgreSQL'],
        },
        {
          group: 'AI & PDF',
          items: ['Google Gemini API (@google/generative-ai)', 'pdf-parse', 'Puppeteer'],
        },
        {
          group: 'Messaging & Realtime',
          items: ['Server-Sent Events (SSE)', 'Meta WhatsApp Business Cloud API'],
        },
        {
          group: 'Infrastructure & Tooling',
          items: ['Nginx Reverse Proxy (SSL + SSE zero-buffering)', 'PM2', 'Bruno API Client'],
        },
      ],
    },
  },
  {
    id: 'imperium-magazine',
    title: 'Imperium Magazine',
    category: 'Full-Stack',
    featured: true,
    year: '2026',
    domain: 'imperiummagazine.com',
    image: './projects/magazine-imperium.png',
    tagline: 'Full-Stack Digital Publication & 3D Flipbook Platform',
    highlights: ['10s+ → 3.9s Load', '99.7% → 13.3% CPU', '3D Flipbook'],
    description:
      'Built a high-performance digital publication using Next.js 14 (ISR) and Strapi CMS featuring a custom zero-dependency 3D flipbook reader (progressive PDF.js and multi-WebP spreads), automated nested XML sitemaps, and /llms.txt. Cut page load from 10,000+ ms timeout to 3,949 ms and reduced VPS CPU usage from 99.7% to 13.3%.',
    stack: [
      'Next.js 14',
      'React 18',
      'TypeScript',
      'Strapi CMS',
      'PDF.js',
      'Framer Motion',
      'Nginx',
    ],
    liveUrl: 'https://www.imperiummagazine.com/',
    repoUrl: 'https://github.com/',
    caseStudy: {
      role: 'Full-Stack Developer / Frontend Architect',
      architecture:
        'Next.js 14 (App Router, ISR) + Strapi Headless CMS + Custom 3D Flipbook Engine + Nginx / PM2',
      overview:
        'Imperium Magazine is a global business, leadership, technology, and startup digital publication. Built a high-performance, editorial-grade media platform backed by Strapi CMS that delivers breaking news, long-form articles, and an interactive 3D Digital Magazine Flipbook experience across desktop and mobile.',
      modules: [
        {
          code: 'A',
          title: 'Editorial Architecture & Dynamic Routing',
          points: [
            'Home Page (/): Modular SSR + ISR (revalidate: 60) layout featuring a full-height Featured Hero card, New For You & Trending / Editor Picks sidebar, People’s Focused, Imperium Editions 3D cover carousel, and Today’s Pick.',
            'Category-Filtered Listing Pages (/news & /article): Dynamic Strapi-powered listing pages with sticky category tabs, Load More pagination, and backend-driven filtering.',
            'Article Reader (/article/[slug]): Dynamic SEO metadata (generateMetadata), JSON-LD NewsArticle schema, related articles, and category tree navigation.',
            'Magazine Editions (/magazine/[slug] & /magazine/[slug]/read): Edition showcase page with quick-read highlights and a dedicated fullscreen digital flipbook reader.',
          ],
        },
        {
          code: 'B',
          title: 'Custom 3D Digital Magazine Flipbook (DigitalFlipbook.tsx)',
          points: [
            'Zero-dependency 3D book flipbook engine using CSS preserve-3d transforms and Web Audio API synthesized paper-turn sound.',
            'Dual-Mode Rendering: Direct Multi-WebP Mode splits landscape double-page spreads into Left + Right pages (0s open), while Progressive PDF.js Mode renders the first 4 pages in 1–2s and streams remaining pages in the background via canvas.toBlob + URL.createObjectURL.',
            'Unified Center-Spine Transitions: Smooth translateX spine alignment (-25% / 0% / +25%) so single-page covers open cleanly into two-page spreads.',
            'Mobile-First Single-Page Reader: Switches to 1-page-per-view 3D flip mode on mobile (100dvh) with swipe gestures, edge-tap navigation, and multi-level zoom (1x / 1.75x / 2.25x) with native pan scrolling.',
          ],
        },
        {
          code: 'C',
          title: 'Automated Technical SEO & AI Search Readiness',
          points: [
            'Dynamic Nested XML Sitemaps (scripts/generate-sitemap.mjs): Pre-build & cron-compatible generator producing date-grouped article sitemaps (sitemap_YYYY-MM-DD.xml), pages + magazine editions (sitemap_pages.xml), and /llms.txt for AI search engines.',
            'Canonical Hygiene: Implemented 301 permanent redirects in next.config.js (/top-news → /news, /privacy → /privacy-policy, /refund-cancellation-policy → /refund-and-cancellation-policy) and cleaned up NewsMediaOrganization JSON-LD structured data.',
          ],
        },
      ],
      performanceAudit: {
        challenges: [
          'Slow First Load (10,000+ ms timeout): Full-resolution Strapi PNGs (334 KB – 1.03 MB each, including 88×66 px thumbnails) served unoptimized alongside a 616.6 KB homepage HTML payload carrying unused nested article/PDF data.',
          'Broken Assets & Render-Blocking Fonts: 3 missing local font requests returning 404 on every load and render-blocking CSS @import for Google Fonts.',
          'VPS CPU Bottleneck (99.7% CPU): Diagnosed a duplicate Strapi process under a secondary PM2 user daemon stuck in a 321+ restart crash-loop.',
        ],
        solutions: [
          'Image Pipeline Overhaul: Fixed Strapi format selection in lib/image.ts (thumbnail / small / large), enabled Next.js AVIF/WebP optimization (unoptimized: false, 1-year minimumCacheTTL), and removed unoptimized overrides from HeroSection.',
          'Payload & Network Trimming: Added lightweight carousel mode (getMagazinesServerData(true)) removing heavy nested article/PDF payloads from homepage HTML, lazy-loaded NewsMegaMenu & StoriesMegaMenu on hover, and eliminated all 404 font requests.',
        ],
        results: [
          {
            metric: 'Page Load',
            before: '10,000+ ms (timeout)',
            after: '3,949 ms (0 HTTP 404/500)',
          },
          {
            metric: 'Network Requests',
            before: '38 requests',
            after: '27 requests',
          },
          {
            metric: 'VPS CPU Usage',
            before: '99.7% (crash-loop)',
            after: '13.3% (stable)',
          },
        ],
      },
      techStack: [
        {
          group: 'Frontend & Motion',
          items: ['Next.js 14 (App Router, ISR)', 'React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
        },
        {
          group: 'CMS & Document Engine',
          items: ['Strapi Headless CMS', 'PDF.js', 'Web Audio API'],
        },
        {
          group: 'Infrastructure & SEO',
          items: ['Nginx', 'PM2', 'Nested XML Sitemaps', 'llms.txt', 'JSON-LD'],
        },
      ],
    },
  },
  {
    id: 'pacedrop',
    title: 'PaceDrop',
    category: 'Full-Stack',
    featured: true,
    year: '2026',
    domain: 'pacedrop.io',
    image: './projects/paceroot.png',
    tagline: 'Multi-Vendor B2B & Dropshipping SaaS Platform',
    highlights: ['SELECT FOR UPDATE', 'Two-Way Shopify Sync', 'BullMQ + Redis'],
    description:
      'Architected a 3-portal B2B dropshipping SaaS platform connecting manufacturers and resellers across multiple Shopify stores. Prevented inventory overselling with PostgreSQL SELECT FOR UPDATE row locks, and built two-way price/cancellation sync with wholesale loss guardrails, split-order routing, and HMAC-SHA256 webhooks.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis / BullMQ', 'Shopify API'],
    liveUrl: 'https://github.com/',
    repoUrl: 'https://github.com/',
    caseStudy: {
      role: 'Full-Stack Software Engineer',
      architecture:
        'Modular Event-Driven REST API (Node.js / Express / TypeORM / PostgreSQL / Redis / BullMQ) + Next.js App Router + Shopify OAuth & Admin API',
      problem: {
        summary:
          'In traditional B2B dropshipping, manufacturers manage inventory and fulfillment on their own Shopify stores while resellers sell across multiple independent storefronts. Connecting the two manually leads to critical operational failures:',
        painPoints: [
          'Inventory overselling when multiple resellers sell the same supplier SKU concurrently',
          'Supplier exposure if resellers can see manufacturer store domains, vendors, or contacts',
          'Broken multi-store sync when resellers manage multiple Shopify stores or edit retail prices directly',
          'Split-order chaos when a single customer cart contains items from multiple manufacturers',
        ],
      },
      solution: {
        summary:
          'Engineered PaceDrop as a three-portal, event-driven dropshipping & B2B SaaS platform that automates catalog distribution, real-time inventory/price synchronization, anonymized order routing, and fulfillment tracking across connected Shopify stores:',
        roles: [
          {
            name: 'Manufacturer',
            details:
              'Shopify OAuth & product sync, dropship toggle (auto-pauses LIVE reseller listings on disable), locked wholesale pricing & stock updates, B2B wholesale listings, multi-shipment fulfillment & tracking push, and support chat.',
          },
          {
            name: 'Reseller',
            details:
              'Anonymized catalog discovery, concurrent-safe import, expandable workspace with per-variant +%/+$ overrides, multi-store Shopify push & Loss Risk alerts, order tracking with net profit breakdown, and scoped pd_live_ API keys.',
          },
          {
            name: 'Admin',
            details:
              'Import request approval/reversal (validating live/dropshippable source products), platform order supervision & cancellation/refund sync, manufacturer/reseller directories, B2B approvals, CMS articles & SEO metadata, and lead management.',
          },
        ],
      },
      modules: [
        {
          code: 'A',
          title: 'Modular Event-Driven Backend & Dual Auth',
          points: [
            'Domain modules (auth, channel, manufacturer, reseller, admin, b2b, article, lead, notification, support) communicate via a typed EventBus and offload slow Shopify API calls to BullMQ queues with synchronous fallbacks.',
            'Supports JWT Bearer tokens for web portals and scoped API keys (pd_live_...) for custom reseller storefronts, protected by Redis-backed distributed rate limiting.',
          ],
        },
        {
          code: 'B',
          title: 'High-Density Expandable Workspace UI',
          points: [
            'Built with Next.js App Router, Tailwind CSS, and TanStack Query using an expandable inline-workspace table architecture across Manufacturer, Reseller, and Admin dashboards—eliminating heavy modal context switches.',
          ],
        },
      ],
      engineering: [
        {
          title: 'Preventing Inventory Overselling & Duplicate Imports Under Concurrency',
          details:
            'Merged duplicate variantId entries and sorted variants deterministically before acquiring PostgreSQL pessimistic_write (SELECT ... FOR UPDATE) row locks. Serialized concurrent imports per (resellerId, productId) via pg_advisory_xact_lock and archived deleted Shopify variants instead of hard-deleting.',
        },
        {
          title: 'Multi-Store Shopify Sync, Two-Way Price Sync & Wholesale Loss Guardrail',
          details:
            'Built per-variant pricing overrides (FIXED +$ / PERCENTAGE +%) with idempotent storefront push (PUT with 404 POST fallback). Added products/update webhook two-way sync using 30s Redis self-push echo locks (shopify:reseller_price_push_lock:*) and flagged negative margins with priceSyncWarning + Loss Risk alerts.',
        },
        {
          title: 'Multi-Manufacturer Split-Order Routing & Cross-Manufacturer Isolation',
          details:
            'Scoped orders/create webhook matching to approved ResellerProduct records, grouped line items by manufacturerChannelId into split orders (SHOPIFY-<num>-1, -2) with LIKE idempotency checks, guarded fulfillment pushes against cross-manufacturer leaks, and synced two-way cancellation/refund webhooks transactionally.',
        },
        {
          title: 'Reseller-Manufacturer Anonymity & Webhook Security',
          details:
            'Enforced an Anonymity Guardrail stripping manufacturer, vendor, channel, and channelId fields from all reseller payloads. Verified incoming Shopify webhooks (verifyShopifyWebhook) using HMAC-SHA256 against req.rawBody and encrypted OAuth tokens at rest.',
        },
      ],
      techStack: [
        {
          group: 'Frontend',
          items: ['Next.js (App Router)', 'React', 'TypeScript', 'Tailwind CSS', 'TanStack Query'],
        },
        {
          group: 'Backend & Queue',
          items: ['Node.js', 'Express.js', 'TypeORM', 'PostgreSQL', 'Redis', 'BullMQ', 'Zod'],
        },
        {
          group: 'Integrations & Security',
          items: ['Shopify OAuth & Admin API (2024-04)', 'HMAC-SHA256 Webhooks', 'JWT & Scoped API Keys'],
        },
      ],
    },
  },
  {
    id: 'zwankee',
    title: 'Zwankee',
    category: 'Shopify',
    year: '2025',
    domain: 'zwankee.com',
    image: './projects/zwankee-shopify.png',
    tagline: 'End-to-End Shopify E-Commerce Store & Custom Liquid Theme',
    description:
      'Delivered end-to-end Shopify store setup, bespoke Liquid theme customization, responsive mobile-first UI/UX, and conversion-focused product and collection pages.',
    stack: ['Shopify', 'Liquid', 'HTML & CSS', 'JavaScript', 'UI/UX'],
    liveUrl: 'https://zwankee.com/',
    repoUrl: 'https://zwankee.com/',
  },
  {
    id: 'ostilos',
    title: 'Ostilos',
    category: 'Shopify',
    year: '2025',
    domain: 'ostilos.com',
    image: './projects/ostilos-shopify.png',
    tagline: 'Custom Shopify Storefront & High-Craft E-Commerce UI/UX',
    description:
      'Built a custom Shopify e-commerce storefront with tailored Liquid templates, clean product discovery flows, responsive layouts, and conversion-focused UI/UX.',
    stack: ['Shopify', 'Liquid', 'HTML & CSS', 'JavaScript', 'UI/UX'],
    liveUrl: 'https://ostilos.com/',
    repoUrl: 'https://ostilos.com/',
  },
  {
    id: 'cot-and-candy',
    title: 'Cot & Candy',
    category: 'Shopify',
    year: '2025',
    domain: 'cotandcandy.com',
    image: './projects/cot-and-candy-shopify.png',
    tagline: 'Custom Shopify Storefront & Branded E-Commerce Experience',
    description:
      'Customized a branded Shopify e-commerce store with bespoke Liquid sections, mobile-first product showcases, clean navigation, and responsive UI/UX.',
    stack: ['Shopify', 'Liquid', 'HTML & CSS', 'JavaScript', 'UI/UX'],
    liveUrl: 'https://www.cotandcandy.com/',
    repoUrl: 'https://www.cotandcandy.com/',
  },
];

export const EXPERIENCE = [
  {
    role: 'Full-Stack Developer',
    company: 'Pace E-Commerce Ventures Ltd',
    logo: './pace-logo.jpg',
    location: 'Ahmedabad, Gujarat · On-site',
    period: 'Aug 2024 — Present',
    points: [
      'Architecting and shipping full-stack SaaS platforms and internal operations tools with Next.js, TypeScript, Node.js, PostgreSQL, and Redis.',
      'Built multi-store Shopify integrations, HMAC-verified webhook pipelines, and automated B2B fulfillment workflows.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'CreatPix Infotech LLP',
    logo: './creatpix_logo.jpg',
    location: 'Ahmedabad, Gujarat',
    period: 'Apr 2024 — Jun 2024',
    points: [
      'Customized Shopify themes using Liquid, JavaScript, and modern CSS to deliver responsive, conversion-focused e-commerce storefronts.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'GRABTHESITE',
    logo: './grabthesite.jpg',
    location: 'Ahmedabad, Gujarat',
    period: 'Mar 2022 — Mar 2024',
    points: [
      'Developed responsive web applications and reusable UI components using React.js, JavaScript, and modern CSS.',
      'Delivered fast, cross-browser compatible client websites in collaboration with design and backend teams.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Science (M.Sc. IT) — Computer Science',
    institution: 'Dr. Babasaheb Ambedkar Open University (BAOU), Ahmedabad',
    period: 'Postgraduate',
  },
  {
    degree: 'Bachelor of Science (B.Sc. IT) — Computer Science',
    institution: 'JNVU College, Jodhpur (Rajasthan)',
    period: 'Jun 2019 — Jan 2022',
  },
];

export const SKILLS = [
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML & CSS'],
  },
  {
    group: 'Backend & Data',
    items: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Strapi', 'REST APIs', 'Prisma'],
  },
  {
    group: 'Tools & Workflow',
    items: ['Git & GitHub', 'Vite', 'Docker', 'Figma', 'Vercel', 'Linux', 'WordPress', 'Shopify'],
  },
];

// TODO: Replace with real client/team testimonials before deploying live
export const TESTIMONIALS = [
  {
    quote:
      'Tarun took our fragmented spreadsheets and WhatsApp workflow and turned them into a unified CRM our team uses daily. Fast execution and super clean UI.',
    name: 'Client Name',
    role: 'Founder · Travel Operations',
    project: 'Travel CRM',
  },
  {
    quote:
      'From custom Liquid theme work to performance tuning, Tarun communicates clearly and ships production-ready work without needing hand-holding.',
    name: 'Client Name',
    role: 'Brand Owner · E-Commerce',
    project: 'Shopify Storefront',
  },
];
