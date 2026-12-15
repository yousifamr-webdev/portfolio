import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { PersonaProvider } from "./context/PersonaContext";
import { ThemeProvider } from "./context/ThemeContext";
import { getCaseStudySlugs } from "./data/caseStudies";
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
  return [
    "/",
    "/links",
    ...getCaseStudySlugs().map((slug) => `/case-study/${slug}`),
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

export function render(url: string): { html: string; head: string } {
  const pathname = new URL(url, SITE_URL).pathname;
  const caseStudyMatch = pathname.match(/^\/case-study\/([^/]+)\/?$/);
  const isLinks = pathname === "/links" || pathname === "/links/";
  const seo = isLinks
    ? getLinksSeo()
    : caseStudyMatch
      ? getCaseStudySeo(decodeURIComponent(caseStudyMatch[1]))
      : getHomeSeo();

  const html = renderToString(
    <StaticRouter location={url}>
      <ThemeProvider>
        <PersonaProvider>
          <App />
        </PersonaProvider>
      </ThemeProvider>
    </StaticRouter>,
  );

  return { html, head: renderHeadTags(seo) };
}
