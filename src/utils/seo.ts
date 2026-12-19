import type { Language } from "../context/LanguageContext";
import { getAllCaseStudies, getCaseStudy } from "../data/caseStudies";
import { getPortfolioData, portfolioData } from "../data/portfolioData";
import { localizePath } from "./routes";

export const SITE_URL =
  import.meta.env.VITE_SITE_URL || "https://yousifamr.com";

export interface RouteSeo {
  title: string;
  description: string;
  path: string;
  language: Language;
  ogLocale: string;
  alternates?: {
    en: string;
    ar: string;
    xDefault: string;
  };
  robots?: string;
  ogType?: string;
  jsonLd?: unknown;
}

const HOME_DESCRIPTION: Record<Language, string> = {
  en: "Yousif Amr is a web developer in Egypt building fast websites, landing pages, online stores, interactive menus, and booking systems that grow your business.",
  ar: "يوسف عمرو مطور مواقع في مصر — تصميم وتطوير مواقع شركات، صفحات هبوط، متاجر إلكترونية، منيو تفاعلي، وأنظمة حجز سريعة بتجيبلك عملاء ومبيعات.",
};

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

function buildAlternates(basePath: string) {
  const enUrl = getCanonicalUrl(localizePath(basePath, "en"));
  const arUrl = getCanonicalUrl(localizePath(basePath, "ar"));
  return {
    en: enUrl,
    ar: arUrl,
    xDefault: enUrl,
  };
}

export function getHomeSeo(language: Language = "en"): RouteSeo {
  const origin = getSiteOrigin();
  const path = localizePath("/", language);
  const homeUrl = getCanonicalUrl(path);
  const personId = getPersonId();
  const websiteId = `${origin}/#website`;
  const profileId = `${origin}/#profile`;
  const data = getPortfolioData(language);
  const { identity, recruiter, projects, experience, skillCategories } = data;
  const title = `${identity.name} | ${recruiter.title}`;
  const knowsAbout = Array.from(
    new Set(skillCategories.flatMap((category) => category.skills)),
  );

  return {
    title,
    description: HOME_DESCRIPTION[language],
    path,
    language,
    ogLocale: language === "ar" ? "ar_EG" : "en_US",
    alternates: buildAlternates("/"),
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
          knowsLanguage: ["en", "ar"],
          address: {
            "@type": "PostalAddress",
            addressLocality: language === "ar" ? "القاهرة" : "Cairo",
            addressCountry: language === "ar" ? "مصر" : "Egypt",
          },
          sameAs: [
            identity.github,
            identity.linkedin,
            identity.facebook,
            identity.instagram,
          ],
          alumniOf: experience
            .filter((item) => item.kind === "education")
            .map((item) => ({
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
          inLanguage: language,
        },
        {
          "@type": "ProfilePage",
          "@id": profileId,
          url: homeUrl,
          name: title,
          inLanguage: language,
          isPartOf: { "@id": websiteId },
          mainEntity: { "@id": personId },
        },
        {
          "@type": "ItemList",
          name:
            language === "ar"
              ? `مختارات من مشاريع ${identity.name}`
              : `Selected software projects by ${identity.name}`,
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

export function getLinksSeo(language: Language = "en"): RouteSeo {
  const data = getPortfolioData(language);
  const path = localizePath("/links", language);

  return {
    title: language === "ar" ? "يوسف عمرو | الروابط" : "Yousif Amr | Links",
    description:
      language === "ar"
        ? `${data.links.tagline} تصفح البورتفوليو، الفيديو التعريفي، وقنوات التواصل المباشر مع ${data.identity.name}.`
        : `${data.links.tagline} View ${data.identity.name}'s portfolio, promotional reel, and direct contact links.`,
    path,
    language,
    ogLocale: language === "ar" ? "ar_EG" : "en_US",
    alternates: buildAlternates("/links"),
    robots: "index, follow",
    ogType: "profile",
  };
}

export function getCaseStudySeo(
  slug: string,
  language: Language = "en",
): RouteSeo {
  const basePath = `/case-study/${encodeURIComponent(slug)}`;
  const path = localizePath(basePath, language);
  const caseStudy = getCaseStudy(slug, language);
  const data = getPortfolioData(language);

  if (!caseStudy) {
    return {
      title:
        language === "ar"
          ? "دراسة الحالة غير موجودة | يوسف عمرو"
          : "Case Study Not Found | Yousif Amr",
      description:
        language === "ar"
          ? "دراسة الحالة المطلوبة مش متاحة حالياً."
          : "The requested case study could not be found.",
      path,
      language,
      ogLocale: language === "ar" ? "ar_EG" : "en_US",
      robots: "noindex, follow",
      ogType: "article",
    };
  }

  const description = caseStudy.tagline;
  const canonicalUrl = getCanonicalUrl(path);
  const homeUrl = getCanonicalUrl(localizePath("/", language));
  const brandSuffix = language === "ar" ? "يوسف عمرو" : "Yousif Amr";

  return {
    title: `${caseStudy.title} | ${brandSuffix}`,
    description,
    path,
    language,
    ogLocale: language === "ar" ? "ar_EG" : "en_US",
    alternates: buildAlternates(basePath),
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
          inLanguage: language,
          url: canonicalUrl,
          mainEntityOfPage: canonicalUrl,
          keywords: caseStudy.meta.tools,
          author: { "@id": getPersonId() },
          publisher: { "@id": getPersonId() },
          about: {
            "@type": "SoftwareSourceCode",
            name:
              data.projects.find(
                (project) => project.id === caseStudy.projectId,
              )?.title ?? caseStudy.title,
            codeRepository: data.projects.find(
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
              name: language === "ar" ? "الرئيسية" : "Home",
              item: homeUrl,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: language === "ar" ? "المشاريع" : "Projects",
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

  const arData = getPortfolioData("ar");
  const arCaseStudies = getAllCaseStudies("ar");
  const arCaseStudyLines = arCaseStudies.map(
    (caseStudy) =>
      `- **${caseStudy.title}** — ${caseStudy.tagline} [اقرأ دراسة الحالة](${getCanonicalUrl(`/ar/case-study/${caseStudy.slug}`)})`,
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
    `- Arabic portfolio: ${getCanonicalUrl("/ar")}`,
    `- Links hub: ${getCanonicalUrl("/links")}`,
    `- Arabic links hub: ${getCanonicalUrl("/ar/links")}`,
    `- Email: [${identity.email}](mailto:${identity.email})`,
    `- Phone: ${identity.phone}`,
    `- GitHub: ${identity.github}`,
    `- LinkedIn: ${identity.linkedin}`,
    `- Facebook: ${identity.facebook}`,
    `- Instagram: ${identity.instagram}`,
    "",
    "## العربية (Egyptian Arabic)",
    "",
    `${arData.identity.name} — ${arData.recruiter.title} (${arData.recruiter.location}). ${arData.recruiter.availabilityBadge} (${arData.recruiter.availability}). ${arData.links.tagline}`,
    "",
    `- البورتفوليو بالعربي: ${getCanonicalUrl("/ar")}`,
    `- صفحة الروابط بالعربي: ${getCanonicalUrl("/ar/links")}`,
    ...arCaseStudyLines,
    "",
  ].join("\n");
}

export function renderHeadTags(seo: RouteSeo): string {
  const canonicalUrl = getCanonicalUrl(seo.path);
  const imageUrl = escapeHtml(`${getSiteOrigin()}/portrait.webp`);
  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);
  const ogType = escapeHtml(seo.ogType ?? "website");
  const ogLocale = escapeHtml(seo.ogLocale);
  const alternateTags = seo.alternates
    ? [
        `<link rel="alternate" hreflang="en" href="${escapeHtml(seo.alternates.en)}" data-route-alternate="true" />`,
        `<link rel="alternate" hreflang="ar-EG" href="${escapeHtml(seo.alternates.ar)}" data-route-alternate="true" />`,
        `<link rel="alternate" hreflang="x-default" href="${escapeHtml(seo.alternates.xDefault)}" data-route-alternate="true" />`,
      ]
    : [];
  const jsonLdTag = seo.jsonLd
    ? `<script type="application/ld+json" data-route-seo="true">${serializeJsonLd(seo.jsonLd)}</script>`
    : "";

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${escapeHtml(seo.robots ?? "index, follow")}" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    ...alternateTags,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:locale" content="${ogLocale}" />`,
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
  updateMeta("property", "og:locale", seo.ogLocale);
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
    .querySelectorAll('link[data-route-alternate="true"]')
    .forEach((node) => node.remove());
  if (seo.alternates) {
    const entries: Array<[string, string]> = [
      ["en", seo.alternates.en],
      ["ar-EG", seo.alternates.ar],
      ["x-default", seo.alternates.xDefault],
    ];
    for (const [hreflang, href] of entries) {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = hreflang;
      link.href = href;
      link.dataset.routeAlternate = "true";
      document.head.append(link);
    }
  }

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
