export type ProjectCategory = "Full-Stack" | "Frontend" | "Backend" | "Databases" | "Dev Tools/Cloud";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  impact: string;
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
  role: string;
  company: string;
  period: string;
  summary: string;
  achievements: string[];
}

export interface SkillCategory {
  name: "Frontend" | "Backend" | "Databases" | "Dev Tools/Cloud";
  description: string;
  skills: string[];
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
    title: string;
    stack: string[];
    metrics: string[];
  };
  showcase: {
    title: string;
    description: string;
    trustHighlights: string[];
    featuredProject: {
      projectId: string;
      label: string;
      description: string;
    };
  };
  projects: Project[];
  experience: Experience[];
  skillCategories: SkillCategory[];
}

export const portfolioData: PortfolioData = {
  identity: {
    name: "Yousif Amr",
    email: "yousifamr811@gmail.com",
    phone: "+20 109 400 5690",
    github: "https://github.com/yousifamr-webdev",
    linkedin: "https://www.linkedin.com/in/yousif-amr/",
    facebook: "https://web.facebook.com/yousif.amr.fb",
    instagram: "https://www.instagram.com/yousifamr_/",
  },
  recruiter: {
    title: "Full-Stack Software Engineer",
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
    metrics: [
      "68 RESTful API Endpoints (FreshCart)",
      "11 NoSQL Relational Models (Mongoose)",
      "Sub-100ms Modular API Latencies",
      "Real-Time Bidirectional WebSockets (SocialApp)",
    ],
  },
  showcase: {
    title: "Architecting Scalable Backend Systems & High-Performance Web Apps.",
    description:
      "Full-stack software engineer building modular NestJS/Node architectures, real-time WebSocket communication, and responsive production interfaces.",
    trustHighlights: [
      "Everything handled, from idea to launch",
      "Secure logins and customer data protection",
      "Fast and reliable even as you grow",
    ],
    featuredProject: {
      projectId: "ecommerce-nestjs",
      label: "Featured Project",
      description:
        "Online Marketplace: Customers browse, order and pay online.",
    },
  },
  projects: [
    {
      id: "grabit-marketplace",
      title: "Grabit",
      category: "Full-Stack",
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
      githubUrl: "https://github.com/yousifamr-webdev/E-Commerce-NestJS-",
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
}, {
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
      githubUrl: "https://github.com/yousifamr-webdev/Social_App_BE",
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
      githubUrl: "https://github.com/yousifamr-webdev/Sara7a-App",
    },
   
  ],
  experience: [
    {
      id: "route-training",
      role: "Full-Stack Software Engineering Trainee",
      company: "Route IT-Training Center",
      period: "March 2025 — July 2026",
      summary:
        "Owned end-to-end full-stack development, delivering modular backend APIs, responsive user interfaces, and strong authentication layers.",
      achievements: [
        "Developed modular RESTful APIs with Node.js, Express.js, and NestJS, integrating both relational SQL and NoSQL MongoDB databases.",
        "Architected relational schemas with Mongoose and Sequelize, enforcing schema validation and automated population.",
        "Implemented JWT authentication, role-based authorization, and Zod/Joi payload validation to secure sensitive API endpoints.",
        "Maintained code reliability and branch collaboration using Git, modular architecture, and structured centralized error handling.",
      ],
    },
    {
      id: "engineering-foundation",
      role: "Civil Engineering & Software Transition",
      company: "University of Alexandria",
      period: "Graduated July 2026",
      summary:
        "Earned a Bachelor of Science Degree in Civil Engineering while mastering computer science fundamentals and web technologies.",
      achievements: [
        "Applied civil engineering analytical mindset, structural problem-solving, and mathematics to master software engineering systems and algorithms.",
        "Built persistent browser utilities and responsive React applications using Vite and modern ES6+ paradigms.",
        "Completed intensive full-stack certification focusing on scalable web architectures and containerized microservices.",
      ],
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