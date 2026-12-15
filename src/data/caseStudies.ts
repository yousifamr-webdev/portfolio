export interface CaseStudyDecision {
  decision: string;
  why: string;
  tradeoff?: string;
}

export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface CaseStudySection {
  id: string;
  eyebrow: string;
  title: string;
  body: string[];
  bullets?: string[];
  decisions?: CaseStudyDecision[];
  stats?: CaseStudyStat[];
  image?: { src: string; alt: string; caption?: string };
}

export interface CaseStudy {
  slug: string;
  projectId: string;
  title: string;
  tagline: string;
  meta: { role: string; timeline: string; type: string; tools: string[] };
  sections: CaseStudySection[];
}

const caseStudies: CaseStudy[] = [
  {
    slug: "portfolio",
    projectId: "portfolio",
    title: "A Portfolio Built for Two Audiences",
    tagline:
      "How I designed an intentional, dual-view portfolio that speaks plainly to clients and technically to recruiters — backed by semantic design tokens, static prerendering, and automated SEO/GEO.",
    meta: {
      role: "Design, engineering & copywriting",
      timeline: "Ongoing (2026)",
      type: "Personal project · Frontend",
      tools: [
        "React 19",
        "TypeScript",
        "Vite 8",
        "Tailwind CSS",
        "Framer Motion",
        "React Router",
      ],
    },
    sections: [
      {
        id: "identity",
        eyebrow: "Identity & Craft",
        title: "Standing out from generic templates",
        body: [
          "Most developer portfolios look interchangeable — generic templates, noisy gradients, and dense paragraphs that visitors skim past. I wanted a site that immediately signals intentional craftsmanship and personal ownership, while staying fast and easy to scan.",
          "The visual identity is anchored by a custom geometric YA monogram, a subtle 80px architectural drafting grid, hairline borders, and directional depth separators between sections.",
        ],
        decisions: [
          {
            decision: "Dark-first semantic design tokens with full Light Mode",
            why: "Deep charcoal surfaces with a lavender accent feel focused by default, while a crisp slate-and-cobalt Light Mode supports readers who prefer bright interfaces. All colors flow through CSS custom properties with zero raw hex values in components.",
            tradeoff:
              "Ambient glows and button halos are scoped strictly to Dark Mode so Light Mode surfaces stay clean without purple or cobalt bleed.",
          },
          {
            decision: "System typography with zero external webfonts",
            why: "Tailwind's native sans-serif and monospace stacks load instantaneously with zero layout shift and keep focus on hierarchy and spacing.",
            tradeoff:
              "Relies on strong typographic scale, tracking, and restraint rather than a custom display typeface.",
          },
          {
            decision: "Concise, high-signal sections over exhaustive copy",
            why: "Visitors scan first and read second. Keeping heroes short and removing verbose benchmark or achievement lists gets people straight to live work.",
          },
        ],
      },
      {
        id: "intro",
        eyebrow: "Entry Experience",
        title: "A short theatrical intro with zero pressure",
        body: [
          "Opening with a full-screen persona gate is a deliberate trade-off: instead of dropping everyone onto the same generic landing page, a brief 1.5-second reveal introduces the YA monogram and asks who is visiting.",
          "To keep friction low, 'Just curious' is highlighted as the zero-pressure default, a subtle 'Skip →' link in the corner routes technical visitors straight to the Recruiter view, and direct links to /links or /case-study/:slug bypass the gate completely.",
        ],
        image: {
          src: "/projects/personal-portfolio/intro-dark.webp",
          alt: "Full-screen dark intro overlay showing the YA monogram, Who is visiting? heading, and three persona buttons",
          caption:
            "The theatrical intro overlay after its 1.5s reveal: highlighted 'Just curious' default and subtle 'Skip →' escape hatch.",
        },
        decisions: [
          {
            decision: "Session-scoped persistence in sessionStorage",
            why: "Every fresh browser visit experiences the signature intro hook, while page refreshes within the same tab never repeat it.",
            tradeoff:
              "Closing and reopening the browser shows the intro again, which is intentional for a short brand-defining entry.",
          },
          {
            decision: "Global reduced-motion support",
            why: "Wrapping the app in Framer Motion's MotionConfig reducedMotion='user' and checking prefers-reduced-motion in IntroOverlay skips the 1.5s delay and suppresses scale/slide transforms for motion-sensitive visitors.",
          },
        ],
      },
      {
        id: "dual-view",
        eyebrow: "Dual-View System",
        title: "Two voices, one coherent portfolio",
        body: [
          "Prospective clients want business outcomes, reassurance, and clear next steps without backend jargon. Recruiters and engineering managers want role readiness, core stack clarity, and an immediate resume download.",
          "Three personas (Recruiter, Potential client, Just curious) map cleanly onto two views — VIEW_TECHNICAL and VIEW_SHOWCASE — switchable anytime from the sticky Navbar. On direct sub-route visits where no persona is stored yet, the Navbar displays a neutral 'Switch View' label.",
        ],
        image: {
          src: "/projects/personal-portfolio/client-hero-dark.webp",
          alt: "Client view hero in Dark Mode with plain-language headline, portrait, and Grabit featured project card",
          caption:
            "VIEW_SHOWCASE (Client / Curious): outcome-focused copy, trust highlights, and a direct featured-project jump to Grabit.",
        },
        decisions: [
          {
            decision: "Persona-aware Hero, Projects, and Contact",
            why: "Tailors the highest-leverage touchpoints: ClientHero vs RecruiterHero, optional technical descriptions on project cards (falling back to plain-language impact when omitted), and persona-tailored contact copy, intent chips, and WhatsApp greetings.",
            tradeoff:
              "ExperienceTimeline and TechStackBento stay shared across both views to avoid maintaining duplicate sections.",
          },
          {
            decision: "All projects visible and filterable in both views",
            why: "Hiding projects per persona risks hiding relevant proof. Visual full-stack projects lead the grid, while category filters (All, Full-Stack, Backend, Frontend) and the zoomable lightbox gallery remain available to everyone.",
          },
        ],
      },
      {
        id: "channels",
        eyebrow: "Conversion & Channels",
        title: "Frictionless contact and a dedicated /links hub",
        body: [
          "Visitors abandon contact pages when forced to switch apps or fill out long forms. The homepage keeps the form strictly to three fields (Name, Email, Message) plus intent chips, alongside one-click Copy Email, Call, and WhatsApp shortcuts.",
          "For mobile traffic arriving from social media bios, /links provides a standalone chrome-free bio hub with a looping promotional reel, fullscreen player, ghost contact buttons, and a 'See my work →' CTA that lands directly in Client view.",
        ],
        image: {
          src: "/projects/personal-portfolio/recruiter-light.webp",
          alt: "Recruiter view hero in Light Mode showing cobalt accent buttons, availability badge, and core stack dossier card",
          caption:
            "VIEW_TECHNICAL (Recruiter) in Light Mode: crisp slate and cobalt surfaces, resume CTA, and glow-free light elevation.",
        },
        decisions: [
          {
            decision: "Hardened Web3Forms delivery with honest inline errors",
            why: "Web3Forms keeps the site 100% static without a custom backend. Moving the key to VITE_WEB3FORMS_ACCESS_KEY, adding a hidden botcheck honeypot, and replacing silent mailto: fallbacks with an accessible inline error banner keeps delivery honest and preserves user input on failure.",
            tradeoff:
              "Relies on an external form service rather than a first-party inbox database, with Retry, Copy Email, WhatsApp, and an opt-in Email Client link always one tap away.",
          },
          {
            decision: "Always-Dark /links page scoped with semantic tokens",
            why: "A looping video backdrop requires dark contrast regardless of the global Light/Dark toggle. Scoping a local .dark container on /links keeps it Always-Dark while reusing the exact same semantic tokens and PersonalLogo component.",
          },
        ],
      },
      {
        id: "architecture",
        eyebrow: "Architecture & SEO/GEO",
        title: "Single source of truth, automated at build time",
        body: [
          "The entire site runs as a static, build-time prerendered React 19 and Vite 8 application on Vercel — zero backend servers, zero database overhead, and strict TypeScript type-checking wired directly into npm run build.",
          "All editable content lives in typed modules (portfolioData.ts and caseStudies.ts). At build time, scripts/prerender.mjs dynamically discovers every route and generates static HTML, Schema.org JSON-LD, sitemap.xml, robots.txt, and llms.txt automatically so search engines and AI crawlers never read stale metadata.",
        ],
        decisions: [
          {
            decision: "Dynamic prerendering + build-time SEO/GEO artifacts",
            why: "Hand-maintaining JSON-LD, sitemap.xml, and llms.txt caused project names, URLs, and availability status to drift. Generating all of them from portfolioData.ts and caseStudies.ts guarantees canonical consistency on https://yousifamr.com (and preview overrides via VITE_SITE_URL).",
            tradeoff:
              "Requires a brief SSR bundle + prerender step during npm run build, adding ~1–2 seconds to build time in exchange for instant static HTML and zero metadata drift.",
          },
          {
            decision: "Mobile reading ergonomics for long-form case studies",
            why: "Because the desktop sticky 'On this page' sidebar is hidden on mobile, a compact lg:hidden floating TOC drawer and Back-to-top bar lets phone and tablet readers track progress and jump sections effortlessly.",
          },
        ],
      },
    ],
  },
  {
    slug: "grabit",
    projectId: "grabit-marketplace",
    title: "Grabit: Decoupled E-Commerce Storefront & Modular NestJS API",
    tagline:
      "How I built a fast, branded Next.js 15 shopping storefront alongside a standalone 11-module NestJS, MongoDB, Stripe, and AWS S3 commerce backend — and the practical trade-off behind keeping the live demo decoupled.",
    meta: {
      role: "Full-Stack Engineer (Solo)",
      timeline: "2025",
      type: "Full-Stack E-Commerce Platform",
      tools: [
        "Next.js 15",
        "NestJS 11",
        "TypeScript",
        "MongoDB & Mongoose",
        "NextAuth",
        "Zod",
        "Stripe",
        "AWS S3",
        "Redis",
      ],
    },
    sections: [
      {
        id: "overview",
        eyebrow: "Storefront & Brand",
        title: "Making an online store feel branded, clear, and effortless",
        body: [
          "Online shoppers decide within seconds whether a storefront feels trustworthy. Grabit was built to cover the full retail journey — browsing categories and brands, saving wishlists, managing a persistent cart, checking out via cash or card, and tracking order history — without the cluttered feel of a generic template.",
          "Rather than leaving default UI boilerplate in place, the Next.js 15 storefront pairs a custom Grabit brand kit (deep forest-green and warm-yellow wordmark, icons, and Open Graph assets) with Radix UI primitives and skeleton loading states.",
        ],
        image: {
          src: "/projects/grabit/hero.avif",
          alt: "Grabit storefront homepage showing the custom forest-green and yellow wordmark, search bar, promotional banner slider, and popular categories strip",
          caption:
            "The live Grabit storefront: custom brand kit, promotional hero slider, category discovery, and instant navigation.",
        },
        decisions: [
          {
            decision: "Custom brand kit + Radix UI primitives over a boxed theme",
            why: "Combining accessible Radix primitives (dialogs, sheets, alerts, navigation) with Tailwind CSS v4 and a dedicated Grabit visual identity keeps components consistent and keyboard-friendly without fighting opinionated theme overrides.",
            tradeoff:
              "Required authoring bespoke brand assets, form layouts, and page skeletons up front instead of dropping in a pre-built storefront template.",
          },
          {
            decision: "Schema-first forms with Zod v4 and React Hook Form",
            why: "Dedicated Zod schemas validate login, registration, multi-step password recovery, profile updates, and checkout addresses before requests leave the browser, giving immediate field-level feedback.",
          },
        ],
      },
      {
        id: "storefront-auth",
        eyebrow: "Storefront Architecture",
        title: "Server Actions, NextAuth sessions, and edge route guards",
        body: [
          "E-commerce storefronts handle sensitive mutations — adding items to carts, updating quantities, initiating payments, and recovering accounts. Grabit uses Next.js 15 App Router Server Actions paired with NextAuth v4 so authentication tokens stay server-side during cart and checkout mutations.",
          "A dedicated edge middleware layer intercepts protected routes before rendering, keeping account pages private and preventing users from skipping steps in the password-reset flow.",
        ],
        image: {
          src: "/projects/grabit/login.avif",
          alt: "Grabit split-panel sign-in page with a deep forest-green brand panel on the left and email/password form on the right",
          caption:
            "Split-panel AuthShell paired with NextAuth Credentials authentication and edge middleware route protection.",
        },
        decisions: [
          {
            decision: "Next.js Server Actions + NextAuth JWT bridge",
            why: "Cart mutations (add, update quantity, remove, clear) and checkout actions run on the server and resolve the user's token via getMyToken(), keeping auth headers out of client-side fetch calls.",
            tradeoff:
              "Adds a server hop for cart updates compared to direct browser-to-API requests, which is worthwhile for cleaner session handling.",
          },
          {
            decision: "Edge middleware guards with reset-step verification",
            why: "src/middleware.ts blocks unauthenticated access to /cart, /profile, /allorders, and /wishlist, redirects signed-in users away from /login and /register, and gates /forgotpassword/resetpassword behind a resetVerified cookie.",
          },
        ],
      },
      {
        id: "backend-architecture",
        eyebrow: "Modular NestJS API",
        title: "An 11-module NestJS backend built for the same commerce domain",
        body: [
          "Alongside the Next.js storefront, I built a standalone NestJS 11 and MongoDB API (E-Commerce-NestJS-) modeling the complete backend domain: authentication, users, categories, subcategories, brands, products, carts, coupons, orders, wishlists, and saved addresses.",
          "Each domain owns its own NestJS module, controller, service, and typed DTOs, backed by Mongoose schemas and a shared repository abstraction so query patterns stay uniform across endpoints.",
        ],
        stats: [
          { value: "11", label: "NestJS domain modules" },
          { value: "10", label: "Mongoose data models" },
          { value: "2", label: "Checkout modes (COD & Stripe)" },
        ],
        decisions: [
          {
            decision: "Generic DBRepo<T> base repository with parallel pagination",
            why: "Centralizing CRUD helpers, version increments, and a paginate() method that runs find() and countDocuments() via Promise.all eliminates repetitive Mongoose boilerplate across services.",
            tradeoff:
              "Complex aggregations or multi-collection lookups still drop down to injected Mongoose models when needed.",
          },
          {
            decision: "Global ResponseInterceptor and strict validation pipes",
            why: "Normalizing API envelopes through a shared interceptor while validating payloads with class-validator DTOs, Zod schemas, and a dedicated FileValidationPipe keeps controller handlers focused on domain logic.",
          },
        ],
      },
      {
        id: "security-commerce",
        eyebrow: "Security, Media & Orders",
        title: "Composable RBAC, AWS S3 uploads, and dual-payment orders",
        body: [
          "Commerce backends fail when authorization, media handling, or order state transitions are bolted on as afterthoughts. The NestJS API layers composable guards, Redis-backed verification, and cloud object storage directly into its shared infrastructure.",
          "Orders support both Cash on Delivery (COD) and Stripe Checkout sessions — including server-side coupon totals, Stripe refund handling, owner-scoped order access checks, and soft-delete audit timestamps.",
        ],
        image: {
          src: "/projects/grabit/orders.avif",
          alt: "Grabit Order History screen showing status filter pills (All orders, Paid, Unpaid, Delivered, In transit), order search, and itemized order card #1263",
          caption:
            "Order History view with payment and delivery status filters, order search, and itemized purchase breakdown.",
        },
        decisions: [
          {
            decision: "Composable @Auth decorator with JWT + RBAC guards and Redis",
            why: "Pairing AuthenticationGuard and AuthorizationGuard behind custom decorators (@Auth, @User, @TokenPayload) enforces role-based access cleanly across admin catalog mutations and customer order routes, with Redis supporting OTP and token lifecycle checks.",
          },
          {
            decision: "AWS S3 media service + dual COD/Stripe order lifecycle",
            why: "Offloading product and category imagery to AWS S3 keeps the API stateless, while OrderService handles COD creation, Stripe Checkout sessions, refunds, and soft deletes (deletedAt, deletedBy) without losing order audit trails.",
            tradeoff:
              "Requires managing S3 bucket permissions, Stripe webhook/session configuration, and Redis alongside MongoDB in deployment.",
          },
        ],
      },
      {
        id: "decoupled-tradeoff",
        eyebrow: "Architecture Trade-Off",
        title: "Why the live demo and NestJS API stay decoupled today",
        body: [
          "In a live portfolio, reliability matters: recruiters and clients click demo links at any hour and expect real catalog items, instant login, and working checkout flows without cold-starting a paid database or empty seed environment.",
          "To balance always-on browsing with full-stack proof, the deployed Grabit storefront (grabit-marketplace) currently runs against a hosted public e-commerce sandbox API, while the linked E-Commerce-NestJS- repository houses the complete NestJS, MongoDB, Redis, Stripe, and AWS S3 backend I built for the same domain.",
        ],
        decisions: [
          {
            decision: "Keep the live storefront on a hosted sandbox API for zero-downtime demos",
            why: "Guarantees visitors can browse populated products, categories, wishlists, and order history immediately with zero ongoing cloud hosting cost for MongoDB, Redis, and S3.",
            tradeoff:
              "The two repositories are not wired together in production today. Connecting them is a straightforward adapter swap once the NestJS API is deployed with seeded catalog data and aligned auth/cart response contracts.",
          },
        ],
      },
    ],
  },
];

export function getAllCaseStudies(): readonly CaseStudy[] {
  return caseStudies;
}

export function getCaseStudySlugs(): string[] {
  return caseStudies.map((caseStudy) => caseStudy.slug);
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}
