import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { LanguageProvider, type Language } from "./context/LanguageContext";
import { PersonaProvider } from "./context/PersonaContext";
import { ThemeProvider } from "./context/ThemeContext";
import { getCaseStudySlugs } from "./data/caseStudies";
import { getLanguageFromPathname, stripLanguagePrefix } from "./utils/routes";
import {
  generateLlmsTxt,
  generateRobotsTxt,
  generateSitemapXml,
  getCaseStudySeo,
  getHomeSeo,
  getLinksSeo,
  renderHeadTags,
  SITE_URL,
} from "./utils/seo";

export function getPrerenderRoutes(): string[] {
  const slugs = getCaseStudySlugs();
  return [
    "/",
    "/links",
    ...slugs.map((slug) => `/case-study/${slug}`),
    "/ar",
    "/ar/links",
    ...slugs.map((slug) => `/ar/case-study/${slug}`),
  ];
}

export function generateStaticArtifacts(): {
  sitemapXml: string;
  robotsTxt: string;
  llmsTxt: string;
} {
  return {
    sitemapXml: generateSitemapXml(getPrerenderRoutes()),
    robotsTxt: generateRobotsTxt(),
    llmsTxt: generateLlmsTxt(),
  };
}

export function render(url: string): {
  html: string;
  head: string;
  language: Language;
} {
  const pathname = new URL(url, SITE_URL).pathname;
  const language = getLanguageFromPathname(pathname);
  const basePath = stripLanguagePrefix(pathname);
  const caseStudyMatch = basePath.match(/^\/case-study\/([^/]+)\/?$/);
  const isLinks = basePath === "/links";
  const seo = isLinks
    ? getLinksSeo(language)
    : caseStudyMatch
      ? getCaseStudySeo(decodeURIComponent(caseStudyMatch[1]), language)
      : getHomeSeo(language);

  const html = renderToString(
    <StaticRouter location={url}>
      <ThemeProvider>
        <LanguageProvider initialLanguage={language}>
          <PersonaProvider>
            <App />
          </PersonaProvider>
        </LanguageProvider>
      </ThemeProvider>
    </StaticRouter>,
  );

  return { html, head: renderHeadTags(seo), language };
}
