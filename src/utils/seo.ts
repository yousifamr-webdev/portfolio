import { getAllCaseStudies, getCaseStudy } from "../data/caseStudies";
import { portfolioData } from "../data/portfolioData";

export const SITE_URL =
  import.meta.env.VITE_SITE_URL || "https://yousifamr.com";

export interface RouteSeo {
  title: string;
  description: string;
  path: string;
  robots?: string;
  ogType?: string;
  jsonLd?: unknown;
}

const HOME_DESCRIPTION =
  "Yousif Amr is a Full-Stack Software Engineer based in Cairo, Egypt, specializing in NestJS, Node.js, TypeScript, React, Next.js, Laravel, MongoDB, and MySQL.";

function getSiteOrigin(): string {
  return SITE_URL.replace(/\/+$/, "");
}

function getCanonicalUrl(path: string): string {
  const origin = getSiteOrigin();
  if (!path || path === "/") {
    return `${origin}/`;
  }
  const normalizedPath = `/${path.replace(/^\/+|\/+$/g, "")}`;
  return `${origin}${normalizedPath}`;
}

function getPersonId(): string {
  return `${getSiteOrigin()}/#person`;
}

export function getHomeSeo(): RouteSeo {
  const origin = getSiteOrigin();
  const homeUrl = getCanonicalUrl("/");
  const personId = getPersonId();
  const websiteId = `${origin}/#website`;
  const profileId = `${origin}/#profile`;
  const { identity, recruiter, projects, experience, skillCategories } =
    portfolioData;
  const title = `${identity.name} | ${recruiter.title}`;
  const knowsAbout = Array.from(
    new Set(skillCategories.flatMap((category) => category.skills)),
  );

  return {
    title,
    description: HOME_DESCRIPTION,
    path: "/",
    robots: "index, follow",
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          "@id": personId,
          name: identity.name,
          jobTitle: recruiter.title,
          url: homeUrl,
          image: `${origin}/portrait.webp`,
          email: identity.email,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Cairo",
            addressCountry: "Egypt",
          },
          sameAs: [
            identity.github,
            identity.linkedin,
            identity.facebook,
            identity.instagram,
          ],
          alumniOf: experience.map((item) => ({
            "@type": "EducationalOrganization",
            name: item.company,
          })),
          knowsAbout,
        },
        {
          "@type": "WebSite",
          "@id": websiteId,
          url: homeUrl,
          name: identity.name,
          publisher: { "@id": personId },
          inLanguage: "en",
        },
        {
          "@type": "ProfilePage",
          "@id": profileId,
          url: homeUrl,
          name: title,
          isPartOf: { "@id": websiteId },
          mainEntity: { "@id": personId },
        },
        {
          "@type": "ItemList",
          name: `Selected software projects by ${identity.name}`,
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "SoftwareSourceCode",
              name: project.title,
              description: project.technicalImpact?.trim() || project.impact,
              codeRepository: project.githubUrl,
              ...(project.liveUrl ? { url: project.liveUrl } : {}),
              programmingLanguage: project.stack,
              keywords: project.stack,
            },
          })),
        },
      ],
    },
  };
}

export function getLinksSeo(): RouteSeo {
  return {
    title: "Yousif Amr | Links",
    description: `${portfolioData.links.tagline} View ${portfolioData.identity.name}'s portfolio, promotional reel, and direct contact links.`,
    path: "/links",
    robots: "index, follow",
    ogType: "profile",
  };
}

export function getCaseStudySeo(slug: string): RouteSeo {
  const path = `/case-study/${encodeURIComponent(slug)}`;
  const caseStudy = getCaseStudy(slug);

  if (!caseStudy) {
    return {
      title: "Case Study Not Found | Yousif Amr",
      description: "The requested case study could not be found.",
      path,
      robots: "noindex, follow",
      ogType: "article",
    };
  }

  const description = caseStudy.tagline;
  const canonicalUrl = getCanonicalUrl(path);
  const homeUrl = getCanonicalUrl("/");

  return {
    title: `${caseStudy.title} | Yousif Amr`,
    description,
    path,
    robots: "index, follow",
    ogType: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TechArticle",
          "@id": `${canonicalUrl}#article`,
          headline: caseStudy.title,
          description,
          url: canonicalUrl,
          mainEntityOfPage: canonicalUrl,
          keywords: caseStudy.meta.tools,
          author: { "@id": getPersonId() },
          publisher: { "@id": getPersonId() },
          about: {
            "@type": "SoftwareSourceCode",
            name:
              portfolioData.projects.find(
                (project) => project.id === caseStudy.projectId,
              )?.title ?? caseStudy.title,
            codeRepository: portfolioData.projects.find(
              (project) => project.id === caseStudy.projectId,
            )?.githubUrl,
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: homeUrl,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Projects",
              item: `${homeUrl}#projects`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: caseStudy.title,
              item: canonicalUrl,
            },
          ],
        },
      ],
    },
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function serializeJsonLd(jsonLd: unknown): string {
  return JSON.stringify(jsonLd).replace(/</g, "\\u003c");
}

export function generateSitemapXml(routes: readonly string[]): string {
  const urls = routes
    .map(
      (route) =>
        `  <url>\n    <loc>${escapeHtml(getCanonicalUrl(route))}</loc>\n  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function generateRobotsTxt(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${getSiteOrigin()}/sitemap.xml\n`;
}

export function generateLlmsTxt(): string {
  const { identity, recruiter, projects, experience, links } = portfolioData;
  const caseStudies = getAllCaseStudies();

  const projectLines = projects.map((project) => {
    const summary = project.technicalImpact?.trim() || project.impact;
    const linksPart = [
      project.liveUrl ? `[Live site](${project.liveUrl})` : null,
      project.caseStudySlug
        ? `[Case study](${getCanonicalUrl(`/case-study/${project.caseStudySlug}`)})`
        : null,
      `[GitHub](${project.githubUrl})`,
    ]
      .filter(Boolean)
      .join(" · ");

    return `- **${project.title}** (${project.category}) — ${summary} Stack: ${project.stack.join(", ")}. ${linksPart}`;
  });

  const caseStudyLines = caseStudies.map(
    (caseStudy) =>
      `- **${caseStudy.title}** — ${caseStudy.tagline} [Read the case study](${getCanonicalUrl(`/case-study/${caseStudy.slug}`)})`,
  );

  const experienceLines = experience.map(
    (item) => `- ${item.role}, ${item.company} (${item.period}) — ${item.summary}`,
  );

  return [
    `# ${identity.name}`,
    "",
    "## Identity & availability",
    "",
    `${identity.name} is a ${recruiter.title} based in ${recruiter.location}. ${recruiter.availabilityBadge} (${recruiter.availability}). ${links.tagline}`,
    "",
    "## Core stack",
    "",
    recruiter.stack.join(", "),
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Case studies",
    "",
    ...caseStudyLines,
    "",
    "## Experience and education",
    "",
    ...experienceLines,
    "",
    "## Contact and social links",
    "",
    `- Portfolio: ${getCanonicalUrl("/")}`,
    `- Links hub: ${getCanonicalUrl("/links")}`,
    `- Email: [${identity.email}](mailto:${identity.email})`,
    `- Phone: ${identity.phone}`,
    `- GitHub: ${identity.github}`,
    `- LinkedIn: ${identity.linkedin}`,
    `- Facebook: ${identity.facebook}`,
    `- Instagram: ${identity.instagram}`,
    "",
  ].join("\n");
}

export function renderHeadTags(seo: RouteSeo): string {
  const canonicalUrl = getCanonicalUrl(seo.path);
  const imageUrl = escapeHtml(`${getSiteOrigin()}/portrait.webp`);
  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);
  const ogType = escapeHtml(seo.ogType ?? "website");
  const jsonLdTag = seo.jsonLd
    ? `<script type="application/ld+json" data-route-seo="true">${serializeJsonLd(seo.jsonLd)}</script>`
    : "";

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${escapeHtml(seo.robots ?? "index, follow")}" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:image" content="${imageUrl}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${imageUrl}" />`,
    jsonLdTag,
  ]
    .filter(Boolean)
    .join("\n");
}

function updateMeta(
  attribute: "name" | "property",
  key: string,
  content: string,
): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.content = content;
}

export function updatePageSeo(seo: RouteSeo): void {
  const canonicalUrl = getCanonicalUrl(seo.path);
  document.title = seo.title;

  updateMeta("name", "description", seo.description);
  updateMeta("name", "robots", seo.robots ?? "index, follow");
  updateMeta("property", "og:title", seo.title);
  updateMeta("property", "og:description", seo.description);
  updateMeta("property", "og:url", canonicalUrl);
  updateMeta("property", "og:type", seo.ogType ?? "website");
  updateMeta("name", "twitter:title", seo.title);
  updateMeta("name", "twitter:description", seo.description);

  let canonical = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.append(canonical);
  }
  canonical.href = canonicalUrl;

  document.head
    .querySelector('script[data-route-seo="true"]')
    ?.remove();
  if (seo.jsonLd) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.routeSeo = "true";
    script.textContent = serializeJsonLd(seo.jsonLd);
    document.head.append(script);
  }
}
