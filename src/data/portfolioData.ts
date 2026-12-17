import type { Language } from "../context/LanguageContext";

export type ProjectCategory = "Full-Stack" | "Frontend" | "Backend" | "Databases" | "Dev Tools/Cloud";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  impact: string;
  technicalImpact?: string;
  stack: string[];
  image: string;
  imageLabel: string;
  gallery?: string[];
  liveUrl?: string;
  githubUrl: string;
  caseStudySlug?: string;
}

export interface Experience {
  id: string;
  kind: "work" | "education";
  role: string;
  company: string;
  period: string;
  summary: string;
}

export interface SkillCategory {
  name: "Frontend" | "Backend" | "Databases" | "Dev Tools/Cloud";
  description: string;
  skills: string[];
}

export interface ContactPersonaCopy {
  headline: string;
  description: string;
  messageLabel: string;
  messagePlaceholder: string;
  whatsappGreeting: string;
  intentTags: readonly string[];
  defaultIntent: string;
}

export interface PortfolioData {
  identity: {
    name: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    facebook: string;
    instagram: string;
  };
  recruiter: {
    eyebrow: string;
    title: string;
    subtitle: string;
    availabilityBadge: string;
    location: string;
    availability: string;
    dossierSubtitle: string;
    stack: string[];
  };
  showcase: {
    eyebrow: string;
    headline: string;
    subtitleLines: string[];
    primaryCta: string;
    secondaryCta: string;
    trustHighlights: string[];
    featuredProject: {
      projectId: string;
      label: string;
      description: string;
    };
  };
  footer: {
    tagline: string;
    colophon: string;
    location: string;
    sourceRepoUrl: string;
  };
  links: {
    tagline: string;
  };
  contact: {
    showcase: ContactPersonaCopy;
    technical: ContactPersonaCopy;
  };
  projects: Project[];
  experience: Experience[];
  skillCategories: SkillCategory[];
}

export const portfolioData: PortfolioData = {
  identity: {
    name: "Yousif Amr",
    email: "contact@yousifamr.com",
    phone: "+20 109 400 5690",
    github: "https://github.com/yousifamr-webdev",
    linkedin: "https://www.linkedin.com/in/yousif-amr/",
    facebook: "https://web.facebook.com/yousif.amr.fb",
    instagram: "https://www.instagram.com/yousifamr_/",
  },
  recruiter: {
    eyebrow: "Technical Profile",
    title: "Full-Stack Software Engineer",
    subtitle:
      "Full-stack apps, built end to end: clean data, solid APIs, and interfaces that work on any screen.",
    availabilityBadge: "Available for Full-Time Roles",
    location: "Cairo, Egypt · Remote worldwide",
    availability: "UTC+2 · Available to start immediately",
    dossierSubtitle: "Backend Architecture & Type-Safe Systems",
    stack: [
      "NestJS",
      "Node.js",
      "Express.js",
      "TypeScript",
      "React",
      "Next.js",
      "MongoDB",
      "SQL (MySQL)",
      "Docker",
      "Laravel (PHP)",
    ],
  },
  showcase: {
    eyebrow: "Digital Product Partner",
    headline: "Your Website Should Work As Hard As You Do.",
    subtitleLines: [
      "Finding customers, answering questions, taking orders, 24/7.",
      "The point? A website that earns its keep.",
    ],
    primaryCta: "View My Work",
    secondaryCta: "Let's Talk",
    trustHighlights: [
      "Everything handled, from idea to launch",
      "Secure logins and customer data protection",
      "Fast and reliable even as you grow",
    ],
    featuredProject: {
      projectId: "grabit-marketplace",
      label: "Featured Project",
      description:
        "Online Marketplace: Customers browse, order and pay online.",
    },
  },
  footer: {
    tagline:
      "Building production ready web systems, clean database schemas, and modern interactive user interfaces.",
    colophon: "React 19, TypeScript, Tailwind CSS & Framer Motion",
    location: "Cairo, Egypt / Remote",
    sourceRepoUrl: "https://github.com/yousifamr-webdev/portfolio",
  },
  links: {
    tagline: "Your digital partner — from idea to launch.",
  },
  contact: {
    showcase: {
      headline: "Let's bring your idea to life.",
      description:
        "Tell me about your business or website idea. I handle everything from design to launch — no technical jargon required.",
      messageLabel: "Tell Me About Your Project",
      messagePlaceholder:
        "Share a bit about your business, what you'd like to build, and any timeline you have in mind...",
      whatsappGreeting: "Hi Yousif, I'd love to discuss a project idea.",
      intentTags: [
        "Start a Project",
        "E-Commerce Store",
        "Landing Page",
        "General Inquiry",
      ],
      defaultIntent: "Start a Project",
    },
    technical: {
      headline: "Let's build something durable.",
      description:
        "Available for full-time backend and full-stack engineering roles, technical contracting, and scalable product architectures.",
      messageLabel: "Project or Role Details",
      messagePlaceholder:
        "Tell me about what you're building, scope, timelines, or specifications...",
      whatsappGreeting: "Hi Yousif, I'd like to discuss a project / role.",
      intentTags: [
        "Full-Time Role",
        "Contract / MVP",
        "Backend Architecture",
        "General Inquiry",
      ],
      defaultIntent: "Full-Time Role",
    },
  },
  projects: [
    {
      id: "grabit-marketplace",
      title: "Grabit",
      category: "Full-Stack",
      caseStudySlug: "grabit",
      impact:
        "A complete online store where customers can browse products, save favorites, apply discount coupons, and check out securely—complete with order tracking and easy product management.",
      stack: [
        "Next.js",
        "NestJS",
        "TypeScript",
        "MongoDB",
        "Mongoose",
        "Zod",
        "NextAuth",
        "AWS S3",
      ],
      image: "/projects/grabit/cover.avif",
      imageLabel: "grabit storefront and checkout preview",
      gallery: [
        "/projects/grabit/hero.avif",
        "/projects/grabit/login.avif",
        "/projects/grabit/products.avif",
        "/projects/grabit/categories.avif",
        "/projects/grabit/orders.avif",
      ],
      liveUrl: "https://grabit-marketplace.vercel.app",
      githubUrl: "https://github.com/yousifamr-webdev/nestjs-ecommerce-api",
    },
    {
      id: "forthmark-laravel",
      title: "Forthmark",
      category: "Full-Stack",
      impact:
        "A private workspace for organizing and tracking ideas—letting users break concepts into step-by-step checklists, attach notes, links, and reference images, and track progress from start to finish.",
      stack: [
        "Laravel",
        "PHP",
        "Blade",
        "Alpine.js",
        "Tailwind CSS",
        "Vite",
        "Pest",
        "AWS S3",
      ],
      image: "/projects/forthmark/logo.avif",
      imageLabel: "Forthmark idea dashboard and idea detail preview",
      gallery: [
        "/projects/forthmark/landing-page.avif",
        "/projects/forthmark/show-projects.avif",
        "/projects/forthmark/create-idea.avif",
        "/projects/forthmark/show-idea.avif",
        "/projects/forthmark/idea-in-progress.avif",
        "/projects/forthmark/form.avif",
      ],
      liveUrl: "https://forthmark.wasmer.app",
      githubUrl: "https://github.com/yousifamr-webdev/forthmark",
    },
    {
      id: "rivu-social",
      title: "Rivu",
      category: "Frontend",
      impact:
        "A calm, uncluttered social platform where every connection makes a ripple—share moments, join thoughtful threads, discover genuine voices, follow people, save posts, and engage through comments in a focused feed.",
      stack: [
        "React",
        "Vite",
        "Tailwind CSS",
        "DaisyUI",
        "TanStack Query",
        "React Router",
        "Axios",
        "React Hook Form",
        "Zod",
        "Route Posts API",
      ],
      image: "/projects/rivu/rivu-cover.webp",
      imageLabel: "Rivu social platform feed and auth preview",
      gallery: [
        "/projects/rivu/login.webp",
        "/projects/rivu/feed.webp",
        "/projects/rivu/profile-personal.webp",
        "/projects/rivu/profile-following.webp",
        "/projects/rivu/comments.webp",
      ],
      liveUrl: "https://rivu-social.vercel.app",
      githubUrl: "https://github.com/yousifamr-webdev/rivu-social",
    },
    {
      id: "portfolio",
      title: "Personal Portfolio",
      category: "Frontend",
      caseStudySlug: "portfolio",
      impact:
        "An interactive portfolio website that adapts its layout, messaging, and navigation to match who is viewing it—giving clients, recruiters, and visitors a tailored experience with smooth animations and light/dark themes.",
      stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
      image: "/projects/personal-portfolio/cover-light.webp",
      imageLabel: "Portfolio persona selector and project showcase preview",
      githubUrl: "https://github.com/yousifamr-webdev/portfolio",
    },
    {
      id: "social-app",
      title: "Social App",
      category: "Backend",
      impact:
        "The behind-the-scenes engine for a social networking app, powering user posts, photo uploads, live real-time chat, reactions, and instant notifications.",
      stack: [
        "Node.js",
        "Express",
        "TypeScript",
        "MongoDB",
        "Socket.io",
        "GraphQL",
        "Redis",
        "Firebase",
        "AWS S3",
      ],
      image: "",
      imageLabel: "Social App feed and post details preview",
      githubUrl: "https://github.com/yousifamr-webdev/social-platform-api",
    },
    {
      id: "sara7a-app",
      title: "Sara7a App",
      category: "Backend",
      impact:
        "An anonymous messaging platform where users receive honest feedback through a private link, backed by one-click Google sign-in, two-step account verification, and built-in spam protection.",
      stack: [
        "Node.js",
        "Express",
        "MongoDB",
        "Mongoose",
        "Redis",
        "JWT",
        "Joi",
      ],
      image: "",
      imageLabel: "Sara7a App auth and messaging flow preview",
      githubUrl: "https://github.com/yousifamr-webdev/saraha-api",
    },
   
  ],
  experience: [
    {
      id: "freelance-web-dev",
      kind: "work",
      role: "Freelance Web Developer",
      company: "Independent / Self-Employed",
      period: "July 2026 — Present",
      summary:
        "Delivering end-to-end client websites, landing pages, and full-stack web applications—handling discovery, UI design, backend logic, and production deployment.",
    },
    {
      id: "route-training",
      kind: "education",
      role: "Full-Stack Software Engineering Trainee",
      company: "Route IT-Training Center",
      period: "March 2025 — July 2026",
      summary:
        "Owned end-to-end full-stack development, delivering modular backend APIs, responsive user interfaces, and strong authentication layers.",
    },
    {
      id: "engineering-foundation",
      kind: "education",
      role: "Civil Engineering & Software Transition",
      company: "University of Alexandria",
      period: "Graduated July 2026",
      summary:
        "Earned a Bachelor of Science Degree in Civil Engineering while mastering computer science fundamentals and web technologies.",
    },
  ],
  skillCategories: [
    {
      name: "Frontend",
      description: "Interfaces built with intent, speed, and responsiveness.",
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Tailwind CSS",
        "Bootstrap 5",
        "HTML5 / CSS3",
        "Blade",
        "Alpine.js",
      ],
    },
    {
      name: "Backend",
      description: "Modular services, scalable APIs, and event-driven sockets.",
      skills: [
        "NestJS",
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "Socket.io",
        "JWT Authentication",
        "Role-Based Authorization",
        "Laravel",
        "PHP",
      ],
    },
    {
      name: "Databases",
      description: "Structured relational models and flexible document stores.",
      skills: [
        "MongoDB",
        "Mongoose",
        "SQL (MySQL)",
        "Sequelize",
        "Eloquent ORM",
      ],
    },
    {
      name: "Dev Tools/Cloud",
      description:
        "Containerization, validation, testing, and version control.",
      skills: [
        "Docker",
        "Redis",
        "Git & GitHub",
        "Postman",
        "npm",
        "Zod & Joi Validation",
        "Composer",
        "Pest",
        "Vite",
        "AWS S3",
      ],
    },
  ],
};

const arabicPortfolioOverlay = {
  identityName: "يوسف عمرو",
  recruiter: {
    eyebrow: "الملف التقني",
    title: "مهندس برمجيات Full-Stack",
    subtitle:
      "ببني تطبيقات Full-Stack من أولها لآخرها: قواعد بيانات منظمة، APIs قوية، وواجهات شغالة بسلاسة على أي شاشة.",
    availabilityBadge: "متاح لوظائف Full-Time",
    location: "القاهرة، مصر · شغل Remote لأي مكان",
    availability: "UTC+2 · جاهز أبدأ فوراً",
    dossierSubtitle: "هندسة Backend وأنظمة Type-Safe",
  },
  showcase: {
    eyebrow: "شريكك الرقمي",
    headline: "موقعك المفروض يشتغل بنفس مجهودك.",
    subtitleLines: [
      "يجيبلك عملاء، يرد على أسئلتهم، ويستقبل طلبات 24/7.",
      "الفكرة؟ موقع يجبلك تمنه ويكبّر شغلك.",
    ],
    primaryCta: "شوف شغلي",
    secondaryCta: "يلا نتكلم",
    trustHighlights: [
      "كل حاجة عليّا من الفكرة لحد الإطلاق",
      "تسجيل دخول آمن وحماية لبيانات عملاءك",
      "سريع وثابت حتى مع زيادة شغلك",
    ],
    featuredProject: {
      label: "مشروع مميز",
      description:
        "متجر إلكتروني متكامل: العميل يتصفح، يطلب، ويدفع أونلاين بسهولة.",
    },
  },
  footer: {
    tagline:
      "ببني أنظمة ويب جاهزة للإنتاج، قواعد بيانات منظمة، وواجهات تفاعلية سريعة وحديثة.",
    location: "القاهرة، مصر / Remote",
  },
  links: {
    tagline: "شريكك الرقمي — من الفكرة لحد الإطلاق.",
  },
  contact: {
    showcase: {
      headline: "يلا نطلع فكرتك للنور.",
      description:
        "احكيلي عن مشروعك أو فكرة موقعك. أنا بتولى كل حاجة من التصميم لحد الإطلاق — ومن غير أي مصطلحات معقدة.",
      messageLabel: "احكيلي عن مشروعك",
      messagePlaceholder:
        "شاركني فكرة شغلك، حابب تبني إيه بالظبط، ولو في ميعاد معين في دماغك...",
      whatsappGreeting: "أهلاً يا يوسف، حابب أتكلم معاك في فكرة مشروع.",
      intentTags: [
        "ابدأ مشروع جديد",
        "متجر إلكتروني",
        "صفحة تعريفية (Landing Page)",
        "استفسار عام",
      ] as const,
      defaultIntent: "ابدأ مشروع جديد",
    },
    technical: {
      headline: "يلا نبني سيستم يعيش.",
      description:
        "متاح لوظائف Full-Time في الـ Backend والـ Full-Stack، شغل العقود التقنية، وبناء أنظمة قابلة للتوسع.",
      messageLabel: "تفاصيل المشروع أو الوظيفة",
      messagePlaceholder:
        "احكيلي عن اللي بتبنوه، نطاق الشغل، المواعيد، أو المتطلبات التقنية...",
      whatsappGreeting:
        "أهلاً يا يوسف، حابب أتكلم معاك بخصوص مشروع أو فرصة شغل.",
      intentTags: [
        "وظيفة Full-Time",
        "عقد عمل / MVP",
        "هندسة Backend",
        "استفسار عام",
      ] as const,
      defaultIntent: "وظيفة Full-Time",
    },
  },
  projectImpacts: {
    "grabit-marketplace":
      "متجر إلكتروني متكامل بيخلي العميل يتصفح المنتجات، يحفظ المفضلة، يطبق كوبونات خصم، ويكمل الطلب بأمان — مع متابعة للطلبات وإدارة سهلة للمنتجات.",
    "forthmark-laravel":
      "مساحة عمل خاصة لتنظيم ومتابعة الأفكار — بتقسم فيها كل فكرة لخطوات عملية، وتضيف ملاحظات وروابط وصور مرجعية، وتتابع التقدم من البداية للنهاية.",
    "rivu-social":
      "منصة اجتماعية هادية ومنظمة من غير زحمة — تشارك فيها لحظاتك، تدخل نقاشات مفيدة، تتابع الناس، تحفظ البوستات، وتتفاعل بالتعليقات في Feed مريح للعين.",
    portfolio:
      "بورتفوليو تفاعلي بيغيّر طريقة عرضه، كلامه، وتنقلاته على حسب مين بيتصفحه — بيدي العملاء، مسؤولي التوظيف، والزوار تجربة مخصصة بحركات سلسة ووضع فاتح وداكن.",
    "social-app":
      "المحرك الخلفي (Backend) لتطبيق سوشيال ميديا كامل: بيدير البوستات، رفع الصور، الشات الفوري Real-time، التفاعلات، والإشعارات اللحظية.",
    "sara7a-app":
      "منصة رسائل مجهولة الهوية بتخلي المستخدم يستقبل آراء صريحة من خلال لينك خاص، مع تسجيل دخول بـ Google، تفعيل الحساب بخطوتين، وحماية مدمجة ضد الـ Spam.",
  } as Record<string, string>,
  experience: {
    "freelance-web-dev": {
      role: "مطور مواقع مستقل (Freelance)",
      company: "شغل حر (Independent)",
      period: "يوليو 2026 — الآن",
      summary:
        "بصمّم وأطوّر مواقع وصفحات تعريفية وتطبيقات ويب Full-Stack للعملاء من الأول للآخر — من فهم الفكرة وتصميم الواجهة لحد البرمجة والإطلاق.",
    },
    "route-training": {
      role: "متدرب هندسة برمجيات Full-Stack",
      period: "مارس 2025 — يوليو 2026",
      summary:
        "اشتغلت على تطوير تطبيقات Full-Stack من أولها لآخرها، ببناء Backend APIs منظمة، واجهات متجاوبة، وطبقات حماية وتسجيل دخول قوية.",
    },
    "engineering-foundation": {
      role: "الهندسة المدنية والانتقال لهندسة البرمجيات",
      company: "جامعة الإسكندرية",
      period: "تخرج يوليو 2026",
      summary:
        "حصلت على بكالوريوس الهندسة المدنية وبالتوازي أتقنت أساسيات علوم الحاسب وتقنيات تطوير الويب الحديثة.",
    },
  } as Record<
    string,
    { role: string; company?: string; period: string; summary: string }
  >,
  skillDescriptions: {
    Frontend: "واجهات سريعة ومتجاوبة ومعمولة بعناية لكل التفاصيل.",
    Backend: "خدمات منظمة، APIs قابلة للتوسع، واتصال لحظي بـ Sockets.",
    Databases: "قواعد بيانات علائقية منظمة وقواعد بيانات مرنة للمستندات.",
    "Dev Tools/Cloud": "حاويات Docker، تحقق من البيانات، اختبارات، وإدارة الكود.",
  } as Record<SkillCategory["name"], string>,
};

const arabicPortfolioData: PortfolioData = {
  identity: {
    ...portfolioData.identity,
    name: arabicPortfolioOverlay.identityName,
  },
  recruiter: {
    ...portfolioData.recruiter,
    ...arabicPortfolioOverlay.recruiter,
  },
  showcase: {
    ...portfolioData.showcase,
    ...arabicPortfolioOverlay.showcase,
    featuredProject: {
      ...portfolioData.showcase.featuredProject,
      ...arabicPortfolioOverlay.showcase.featuredProject,
    },
  },
  footer: {
    ...portfolioData.footer,
    ...arabicPortfolioOverlay.footer,
  },
  links: {
    ...portfolioData.links,
    ...arabicPortfolioOverlay.links,
  },
  contact: arabicPortfolioOverlay.contact,
  projects: portfolioData.projects.map((project) => ({
    ...project,
    impact: arabicPortfolioOverlay.projectImpacts[project.id] ?? project.impact,
  })),
  experience: portfolioData.experience.map((item) => {
    const localized = arabicPortfolioOverlay.experience[item.id];
    return localized ? { ...item, ...localized } : item;
  }),
  skillCategories: portfolioData.skillCategories.map((category) => ({
    ...category,
    description:
      arabicPortfolioOverlay.skillDescriptions[category.name] ??
      category.description,
  })),
};

export function getPortfolioData(language: Language): PortfolioData {
  return language === "ar" ? arabicPortfolioData : portfolioData;
}