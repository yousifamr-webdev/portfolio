import type { Language } from "../context/LanguageContext";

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
          "To keep friction low, 'Just curious' is highlighted as the zero-pressure default, a subtle 'Skip →' link in the corner routes visitors straight to the Showcase ('Just curious') view, and direct links to /links, /case-study/:slug, or ?ref= referral URLs bypass the gate completely.",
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
            decision: "Full-page persona separation across Hero, Projects, Sections, and Contact",
            why: "Tailors every touchpoint to the visitor: ClientHero vs RecruiterHero, client Services (#services) & How We Work (#process) replacing ExperienceTimeline & TechStackBento in VIEW_SHOWCASE, and persona-tailored contact copy, intent chips, and WhatsApp greetings.",
            tradeoff:
              "Maintaining distinct Services & Process sections for clients adds extra copy to localize, but keeps technical jargon completely out of the client journey.",
          },
          {
            decision: "Curated visual projects in Client view, full catalog in Recruiter view",
            why: "VIEW_TECHNICAL shows all 6 projects with discipline filters (All, Full-Stack, Backend, Frontend), tech stack pills, and GitHub links. VIEW_SHOWCASE hides backend-only and meta portfolio cards, replaces raw stack pills and GitHub links with build-platform badges (e.g. Custom Code), and only renders platform filters when 2+ platforms exist.",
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
          "Alongside the Next.js storefront, I built a standalone NestJS 11 and MongoDB API (nestjs-ecommerce-api) modeling the complete backend domain: authentication, users, categories, subcategories, brands, products, carts, coupons, orders, wishlists, and saved addresses.",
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
          "To balance always-on browsing with full-stack proof, the deployed Grabit storefront (grabit-marketplace) currently runs against a hosted public e-commerce sandbox API, while the linked nestjs-ecommerce-api repository houses the complete NestJS, MongoDB, Redis, Stripe, and AWS S3 backend I built for the same domain.",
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

export function getAllCaseStudies(
  language: Language = "en",
): readonly CaseStudy[] {
  return language === "ar" ? arabicCaseStudies : caseStudies;
}

export function getCaseStudySlugs(): string[] {
  return caseStudies.map((caseStudy) => caseStudy.slug);
}

export function getCaseStudy(
  slug: string,
  language: Language = "en",
): CaseStudy | undefined {
  return getAllCaseStudies(language).find(
    (caseStudy) => caseStudy.slug === slug,
  );
}

const arabicCaseStudies: CaseStudy[] = [
  {
    slug: "portfolio",
    projectId: "portfolio",
    title: "بورتفوليو مبني لجمهورين مختلفين",
    tagline:
      "إزاي صممت بورتفوليو مقصود بيخاطب العملاء ببساطة وبيخاطب مسؤولي التوظيف بلغة تقنية واضحة — مبني على Design Tokens دلالية، Static Prerendering، وأتمتة الـ SEO/GEO.",
    meta: {
      role: "تصميم، برمجة، وكتابة المحتوى",
      timeline: "مستمر (2026)",
      type: "مشروع شخصي · Frontend",
      tools: caseStudies[0].meta.tools,
    },
    sections: [
      {
        id: "identity",
        eyebrow: "الهوية والتفاصيل",
        title: "الفرق عن القوالب الجاهزة المتكررة",
        body: [
          "معظم بورتفوليوهات المبرمجين بتبان شبه بعض — قوالب جاهزة، ألوان متدرجة مزعجة، وفقرات طويلة محدش بيقراها. كنت عايز موقع يوصّل من أول ثانية إحساس الشغل المتفصل بإيدك والاهتمام بالتفاصيل، وفي نفس الوقت يفضل سريع وسهل في التصفح.",
          "الهوية البصرية مبنية حوالين شعار YA الهندسي المخصص، وشبكة هندسية خفيفة بمسافات 80px، وحدود رفيعة، وفواصل عمق خفيفة بين الأقسام.",
        ],
        decisions: [
          {
            decision: "وضع داكن افتراضي بـ Design Tokens دلالية مع وضع فاتح كامل",
            why: "الخلفيات الداكنة مع الـ Lavender Accent بتدي تركيز مريح للعين، والوضع الفاتح بألوان Slate و Cobalt بيخدم اللي بيفضلوا الواجهات الفاتحة. كل الألوان جاية من CSS variables من غير أي ألوان Hex مكتوبة جوا الكود.",
            tradeoff:
              "تأثيرات الـ Glow متخصصة للوضع الداكن بس عشان الواجهات الفاتحة تفضل نضيفة ومن غير بهتان لوني.",
          },
          {
            decision: "خطوط النظام الافتراضية للإنجليزي من غير تحميل خطوط خارجية",
            why: "خطوط النظام في Tailwind بتحمّل في لحظتها من غير أي Layout Shift وبتخلي التركيز على المساحات وتدرج العناوين.",
            tradeoff:
              "بيعتمد على توازن الأحجام والمسافات بدل الاعتماد على خط عرض خارجي.",
          },
          {
            decision: "أقسام مركزة ومختصرة بدل الكلام الكتير",
            why: "الزائر بيبص نظرة سريعة الأول قبل ما يقرا. الاختصار في الـ Hero وشيل القوائم الطويلة بيوصل الناس للشغل الحقيقي فوراً.",
          },
        ],
      },
      {
        id: "intro",
        eyebrow: "تجربة الدخول",
        title: "مقدمة قصيرة ومن غير أي ضغط على الزائر",
        body: [
          "البداية بشاشة ترحيب كاملة (Persona Gate) قرار مقصود: بدل ما كل الناس تدخل على نفس الصفحة التقليدية، حركة سريعة مدتها 1.5 ثانية بتعرض شعار YA وتسأل مين بيزور الموقع.",
          "عشان التجربة تفضل سلسة، اختيار \"عايز أتفرج\" واخد الأولوية كخيار مريح من غير ضغط، وفي زر \"تخطي ←\" في الزاوية بيدخّل الزوار على وضع العرض (\"عايز أتفرج\") فوراً، واللينكات المباشرة لـ /links أو /case-study/:slug أو روابط الخصم ?ref= بتفتح على طول من غير الشاشة دي.",
        ],
        image: caseStudies[0].sections[1].image
          ? {
              ...caseStudies[0].sections[1].image,
              alt: "شاشة الترحيب الداكنة بتعرض شعار YA وسؤال مين بيزورنا النهارده وتلات أزرار لاختيار الوضع",
              caption:
                "شاشة الترحيب بعد ظهورها في 1.5 ثانية: اختيار \"عايز أتفرج\" مميز وزر \"تخطي ←\" متاح في الزاوية.",
            }
          : undefined,
        decisions: [
          {
            decision: "حفظ الاختيار على مستوى الجلسة في sessionStorage",
            why: "كل زيارة جديدة بتشوف حركة الدخول المميزة، لكن الـ Refresh في نفس التاب مبيعِدش الشاشة تاني.",
            tradeoff:
              "قفل المتصفح وفتحه من جديد بيعرض المقدمة تاني، وده مقصود عشان تفضل هوية الدخول حاضرة.",
          },
          {
            decision: "دعم تقليل الحركة (Reduced Motion) على مستوى التطبيق كله",
            why: "استخدام MotionConfig reducedMotion='user' مع فحص prefers-reduced-motion في IntroOverlay بيلغي تأخير الـ 1.5 ثانية ويوقف الحركات الكبيرة للي بيفضلوا تجربة هادية.",
          },
        ],
      },
      {
        id: "dual-view",
        eyebrow: "نظام العرض المزدوج",
        title: "صوتين مختلفين جوا بورتفوليو واحد متماسك",
        body: [
          "العميل المحتمل عايز يعرف النتيجة العملية والاطمئنان والخطوة الجاية من غير تعقيد تقني. مسؤول التوظيف عايز يشوف الجاهزية، التقنيات الأساسية، وزر تحميل الـ CV في ثانية.",
          "تلات شخصيات (مسؤول توظيف، عميل محتمل، عايز أتفرج) بيتوزعوا بوضوح على وضعين عرض — VIEW_TECHNICAL و VIEW_SHOWCASE — وتقدر تبدّل بينهم في أي وقت من الـ Navbar. ولو دخلت على صفحة فرعية مباشرة من غير اختيار مسبق، الـ Navbar بيعرض زر محايد لتغيير الوضع.",
        ],
        image: caseStudies[0].sections[2].image
          ? {
              ...caseStudies[0].sections[2].image,
              alt: "واجهة العميل في الوضع الداكن مع عنوان واضح وصورة شخصية وكارت مشروع Grabit المميز",
              caption:
                "وضع VIEW_SHOWCASE (العميل / عايز أتفرج): كلام بيركز على النتيجة، نقط ثقة، ونقلة مباشرة لمشروع Grabit المميز.",
            }
          : undefined,
        decisions: [
          {
            decision: "فصل التجربة بالكامل في الـ Hero والمشاريع والأقسام والتواصل",
            why: "بيخصص كل نقطة تفاعل: ClientHero قصاد RecruiterHero، أقسام الخدمات (#services) وطريقة الشغل (#process) بدل الخبرة والمهارات في وضع العميل، ونص تواصل واختيارات نية ورسالة واتساب متفصلة لكل جمهور.",
            tradeoff:
              "تخصيص أقسام مستقلة للعملاء بيحتاج ترجمة ومحتوى إضافي، بس بيمنع أي مصطلحات تقنية توصل للعميل.",
          },
          {
            decision: "مشاريع بصرية مختارة للعملاء، والكتالوج الكامل لمسؤولي التوظيف",
            why: "وضع VIEW_TECHNICAL بيعرض الـ 6 مشاريع كلهم بالفلاتر وتفاصيل الـ Stack ولينكات GitHub. أما وضع VIEW_SHOWCASE فبيخفي مشاريع الـ Backend والبورتفوليو، وبيبدل الـ Stack بشارة منصة التنفيذ (زي برمجة خاصة) عشان التركيز يفضل على النتيجة.",
          },
        ],
      },
      {
        id: "channels",
        eyebrow: "التحويل وقنوات التواصل",
        title: "تواصل من غير تعقيد وصفحة /links مخصصة",
        body: [
          "الزائر بيزهق لما يتجبر يملى فورم طويل أو يفتح تطبيقات تانية غصب عنه. الصفحة الرئيسية بتحافظ على الفورم في 3 خانات بس (الاسم، الإيميل، الرسالة) مع أزرار تحديد الموضوع، وجنبهم نسخ الإيميل بضغطة، المكالمة، والواتساب.",
          "وللزوار اللي جايين من السوشيال ميديا على الموبايل، صفحة /links بتقدم واجهة مستقلة بفيديو تعريفي شغال في الخلفية، مشغل فيديو كامل، أزرار تواصل مباشرة، وزر \"شوف شغلي\" اللي بيدخلك وضع العميل على طول.",
        ],
        image: caseStudies[0].sections[3].image
          ? {
              ...caseStudies[0].sections[3].image,
              alt: "واجهة مسؤول التوظيف في الوضع الفاتح بأزرار Cobalt وشارة الجاهزية وكارت التقنيات الأساسية",
              caption:
                "وضع VIEW_TECHNICAL (مسؤول التوظيف) في الوضع الفاتح: أسطح Slate و Cobalt، زر تحميل الـ CV، وتباين واضح من غير Glow.",
            }
          : undefined,
        decisions: [
          {
            decision: "تأمين إرسال Web3Forms مع رسائل خطأ صريحة",
            why: "Web3Forms بيخلي الموقع Static 100% من غير سيرفر. نقل المفتاح لـ VITE_WEB3FORMS_ACCESS_KEY، إضافة حقل حماية خفي botcheck، وعرض رسالة خطأ صريحة بتحافظ على كلام المستخدم لو حصلت مشكلة شبكة.",
            tradeoff:
              "بيعتمد على خدمة خارجية للإرسال، لكن دايماً في خيارات بديلة بضغطة واحدة زي Retry، نسخ الإيميل، واتساب، أو فتح تطبيق الإيميل.",
          },
          {
            decision: "تثبيت الوضع الداكن في صفحة /links باستخدام نفس الـ Tokens",
            why: "الفيديو الخلفي محتاج تباين داكن ثابت مهما كان اختيار الثيم العام. عزل كلاس .dark محلياً على /links بيحقق ده مع إعادة استخدام نفس الـ Tokens وشعار PersonalLogo.",
          },
        ],
      },
      {
        id: "architecture",
        eyebrow: "البنية والـ SEO/GEO",
        title: "مصدر بيانات واحد بيتجهز أوتوماتيك وقت البناء",
        body: [
          "الموقع كله شغال كتطبيق React 19 و Vite 8 بيتعمله Prerendering وقت البناء على Vercel — من غير سيرفرات Backend ولا قواعد بيانات، ومع فحص TypeScript صارم مدمج جوا npm run build.",
          "كل المحتوى متجمع في ملفات TypeScript محددة (portfolioData.ts و caseStudies.ts). وقت البناء، سكريبت scripts/prerender.mjs بيكتشف كل المسارات أوتوماتيك ويولد ملفات HTML ثابتة، Schema.org JSON-LD، sitemap.xml، robots.txt، و llms.txt عشان محركات البحث وأدوات الذكاء الاصطناعي تقرا بيانات محدثة دايماً.",
        ],
        decisions: [
          {
            decision: "اكتشاف المسارات أوتوماتيك وتوليد ملفات SEO/GEO وقت البناء",
            why: "تعديل JSON-LD و sitemap.xml و llms.txt يدوياً كان بيسبب اختلاف في الأسماء واللينكات. توليدهم من portfolioData.ts و caseStudies.ts بيضمن تطابق كامل على دومين https://yousifamr.com.",
            tradeoff:
              "بيزود خطوة SSR و Prerender سريعة (حوالي 1–2 ثانية) وقت npm run build مقابل HTML جاهز وفوري ومن غير أي تباين في البيانات.",
          },
          {
            decision: "تجربة قراءة مريحة لدراسات الحالة على الموبايل",
            why: "لأن قائمة \"في الصفحة دي\" الجانبية بتختفي على الموبايل، ضفنا شريط عائم في الأسفل فيه فهرس الأقسام وزر طلوع سريع عشان القراءة والتنقل على الموبايل يبقوا سهلين.",
          },
        ],
      },
    ],
  },
  {
    slug: "grabit",
    projectId: "grabit-marketplace",
    title: "Grabit: واجهة متجر مفصولة مع NestJS API متكامل",
    tagline:
      "إزاي بنيت واجهة متجر سريعة بهوية خاصة بـ Next.js 15 مع Backend مستقل من 11 وحدة بـ NestJS، MongoDB، Stripe، و AWS S3 — والقرار العملي ورا فصل الديمو اللايف عن الـ API.",
    meta: {
      role: "مهندس Full-Stack (مشروع فردي)",
      timeline: "2025",
      type: "منصة تجارة إلكترونية Full-Stack",
      tools: caseStudies[1].meta.tools,
    },
    sections: [
      {
        id: "overview",
        eyebrow: "المتجر والهوية",
        title: "إزاي المتجر يبان احترافي، واضح، وسهل في الاستخدام",
        body: [
          "العميل أونلاين بيقرر في ثواني إذا كان المتجر يطمنه ولا لأ. Grabit اتبنى عشان يغطي رحلة الشراء كاملة — تصفح الأقسام والبراندات، حفظ المفضلة، إدارة سلة المشتريات، الدفع كاش أو أونلاين، ومتابعة الطلبات — من غير زحمة القوالب التقليدية.",
          "بدل ما نسيب واجهة افتراضية، واجهة Next.js 15 بتجمع بين هوية Grabit المخصصة (ألوان أخضر غامق وأصفر دافي، أيقونات، وصور مشاركة) مع مكونات Radix UI وحالات تحميل Skeleton مريحة.",
        ],
        image: caseStudies[1].sections[0].image
          ? {
              ...caseStudies[1].sections[0].image,
              alt: "الصفحة الرئيسية لمتجر Grabit بتعرض الشعار، شريط البحث، سلايدر العروض، وشريط الأقسام الشائعة",
              caption:
                "واجهة Grabit اللايف: هوية مخصصة، سلايدر عروض، استكشاف الأقسام، وتنقل سريع.",
            }
          : undefined,
        decisions: [
          {
            decision: "هوية مخصصة مع Radix UI بدل قالب جاهز",
            why: "الجمع بين Radix UI (للنوافذ والقوائم والتنبيهات المتوافقة مع الكيبورد) و Tailwind CSS v4 مع هوية Grabit بيحافظ على ثبات المكونات وسهولة استخدامها.",
            tradeoff:
              "احتاج تجهيز أصول الهوية وتنسيقات الفورم والـ Skeletons من الصفر بدل تركيب قالب جاهز.",
          },
          {
            decision: "التحقق من الفورم بـ Zod v4 و React Hook Form",
            why: "مخططات Zod بتراجع بيانات تسجيل الدخول، إنشاء الحساب، استرجاع الباسورد، تعديل البروفايل، وعناوين الدفع قبل ما الطلب يخرج من المتصفح وتدي تنبيهات فورية.",
          },
        ],
      },
      {
        id: "storefront-auth",
        eyebrow: "بنية الواجهة الأمامية",
        title: "Server Actions، جلسات NextAuth، وحماية المسارات على الـ Edge",
        body: [
          "المتاجر الإلكترونية فيها عمليات حساسة — إضافة منتجات للسلة، تعديل الكميات، الدفع، واسترجاع الحساب. Grabit بيستخدم Next.js 15 App Router Server Actions مع NextAuth v4 عشان التوكنات تفضل على السيرفر وقت تعديل السلة والدفع.",
          "وفي طبقة Edge Middleware بتعترض المسارات المحمية قبل العرض، عشان تحمي صفحات الحساب وتمنع تخطي أي خطوة في مسار استرجاع الباسورد.",
        ],
        image: caseStudies[1].sections[1].image
          ? {
              ...caseStudies[1].sections[1].image,
              alt: "صفحة تسجيل الدخول في Grabit بتصميم مقسوم بين لوحة البراند الخضراء وفورم الإيميل والباسورد",
              caption:
                "تصميم AuthShell المقسوم مع NextAuth Credentials وحماية المسارات بالـ Edge Middleware.",
            }
          : undefined,
        decisions: [
          {
            decision: "دمج Next.js Server Actions مع NextAuth JWT",
            why: "تعديلات السلة (إضافة، تعديل كمية، حذف، تفريغ) وخطوات الدفع بتتنفذ على السيرفر وبتجيب التوكن عبر getMyToken()، فبيانات الـ Auth مبتظهرش في طلبات المتصفح.",
            tradeoff:
              "بيزود خطوة سيرفر لتحديث السلة مقارنة بالاتصال المباشر بالـ API، وده مقابل مناسب لأمان الجلسات.",
          },
          {
            decision: "حماية Edge Middleware مع التحقق من خطوات استرجاع الباسورد",
            why: "ملف src/middleware.ts بيمنع دخول /cart و /profile و /allorders و /wishlist من غير تسجيل دخول، وبيمنع الوصول لصفحة تغيير الباسورد من غير كوكي resetVerified.",
          },
        ],
      },
      {
        id: "backend-architecture",
        eyebrow: "NestJS API مقسم لوحدات",
        title: "Backend من 11 وحدة بـ NestJS مبني لنفس مجال التجارة الإلكترونية",
        body: [
          "بالتوازي مع واجهة Next.js، بنيت API مستقل بـ NestJS 11 و MongoDB (nestjs-ecommerce-api) بيمثل مجال التجارة الإلكترونية بالكامل: المصادقة، المستخدمين، الأقسام الرئيسية والفرعية، البراندات، المنتجات، السلة، الكوبونات، الطلبات، المفضلة، والعناوين المحفوظة.",
          "كل مجال ليه Module و Controller و Service و DTOs خاصة بيه، مع Mongoose Schemas وطبقة Repository موحدة عشان أسلوب الاستعلامات يفضل منظم عبر كل الـ Endpoints.",
        ],
        stats: [
          { value: "11", label: "وحدة (Module) في NestJS" },
          { value: "10", label: "نماذج بيانات Mongoose" },
          { value: "2", label: "طرق دفع (كاش و Stripe)" },
        ],
        decisions: [
          {
            decision: "Repository عام DBRepo<T> مع Pagination متوازي",
            why: "تجميع دوال الـ CRUD وتحديث النسخ ودالة paginate() اللي بتشغل find() و countDocuments() مع بعض بـ Promise.all بيمنع تكرار كود Mongoose في الـ Services.",
            tradeoff:
              "الاستعلامات المعقدة أو الـ Aggregations لسه بتستخدم Mongoose Model مباشرة عند الحاجة.",
          },
          {
            decision: "ResponseInterceptor عام و Validation Pipes صارمة",
            why: "توحيد شكل ردود الـ API عبر Interceptor مشترك مع فحص البيانات بـ class-validator و Zod و FileValidationPipe بيخلي الـ Controllers مركزة في منطق الشغل بس.",
          },
        ],
      },
      {
        id: "security-commerce",
        eyebrow: "الأمان والملفات والطلبات",
        title: "صلاحيات RBAC، رفع ملفات على AWS S3، ودورة حياة كاملة للطلب",
        body: [
          "سيرفرات المتاجر بتعطل لما الأمان أو إدارة الصور أو حالات الطلبات تتضاف كترقيع متأخر. الـ NestJS API بيبني الصلاحيات المتدرجة، التحقق بـ Redis، والتخزين السحابي كجزء أساسي من البنية.",
          "الطلبات بتدعم الدفع عند الاستلام (COD) والدفع عبر Stripe Checkout — شاملة حساب الكوبونات على السيرفر، استرداد المبالغ (Refunds)، التأكد من ملكية الطلب، والحذف الآمن Soft Delete مع تواريخ التدقيق.",
        ],
        image: caseStudies[1].sections[3].image
          ? {
              ...caseStudies[1].sections[3].image,
              alt: "شاشة سجل الطلبات في Grabit بتعرض فلاتر الحالة وبحث الطلبات وتفاصيل الطلب رقم #1263",
              caption:
                "شاشة سجل الطلبات مع فلاتر الدفع والتوصيل والبحث وتفاصيل كل طلب.",
            }
          : undefined,
        decisions: [
          {
            decision: "Decorator مخصص @Auth مع حراس JWT + RBAC و Redis",
            why: "الربط بين AuthenticationGuard و AuthorizationGuard ورا Decorators زي (@Auth، @User، @TokenPayload) بيفرض صلاحيات الأدمن والعميل بنظافة، مع Redis لمتابعة الـ OTP والتوكنات.",
          },
          {
            decision: "خدمة وسائط AWS S3 + دعم COD و Stripe في الطلبات",
            why: "رفع صور المنتجات والأقسام على AWS S3 بيخلي الـ API خفيف (Stateless)، بينما OrderService بيدير إنشاء طلبات الكاش، جلسات Stripe، الاسترداد، والـ Soft Delete (deletedAt, deletedBy) من غير ضياع سجل الطلبات.",
            tradeoff:
              "بيتطلب إدارة صلاحيات S3 وإعدادات Stripe Webhook وتشغيل Redis جنب MongoDB وقت الـ Deployment.",
          },
        ],
      },
      {
        id: "decoupled-tradeoff",
        eyebrow: "قرار معماري",
        title: "ليه الديمو اللايف والـ NestJS API مفصولين حالياً",
        body: [
          "في البورتفوليو اللايف، الاعتمادية أهم حاجة: مسؤولي التوظيف والعملاء بيفتحوا الديمو في أي وقت وبيتوقعوا منتجات جاهزة وتسجيل دخول شغال وتجربة شراء كاملة من غير انتظار قاعدة بيانات مدفوعة أو بيئة فاضية.",
          "عشان نوازن بين ديمو شغال طول الوقت وإثبات خبرة الـ Full-Stack، واجهة Grabit المنشورة (grabit-marketplace) بتشتغل حالياً على Sandbox API متاح للعامة، بينما مستودع nestjs-ecommerce-api المرتبط بيضم الـ Backend الكامل بـ NestJS و MongoDB و Redis و Stripe و AWS S3 اللي بنيته لنفس المشروع.",
        ],
        decisions: [
          {
            decision: "تشغيل الواجهة المنشورة على Sandbox API لضمان استقرار الديمو",
            why: "بيضمن إن أي زائر يقدر يتصفح المنتجات والأقسام والمفضلة وسجل الطلبات فوراً ومن غير تكلفة استضافة شهرية لـ MongoDB و Redis و S3.",
            tradeoff:
              "المشروعين مش مربوطين ببعض في الـ Production حالياً. ربطهم ببعض هيحتاج بس تغيير بسيط في طبقة الـ API adapter بمجرد رفع الـ NestJS API ببيانات أولية وتوحيد شكل استجابة السلة والتسجيل.",
          },
        ],
      },
    ],
  },
];
