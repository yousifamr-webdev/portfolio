import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const templatePath = resolve(root, "dist/index.html");
const serverBundlePath = resolve(root, "dist-ssr/entry-server.js");
const template = readFileSync(templatePath, "utf8");
const { render, getPrerenderRoutes, generateStaticArtifacts } = await import(
  pathToFileURL(serverBundlePath).href,
);

function renderRoute(route, outputPath) {
  const { html, head, language } = render(route);
  const dir = language === "ar" ? "rtl" : "ltr";
  let document = template
    .replace(/<html\b[^>]*>/i, `<html lang="${language}" dir="${dir}" class="dark">`)
    .replace(
      /<title\b[^>]*>[\s\S]*?<\/title>/i,
      "",
    )
    .replace(/<meta\b(?=[^>]*\bname=["']description["'])[^>]*\/?>/gi, "")
    .replace(/<meta\b(?=[^>]*\bname=["']robots["'])[^>]*\/?>/gi, "")
    .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\/?>/gi, "")
    .replace(/<link\b(?=[^>]*\brel=["']alternate["'])(?=[^>]*\bhreflang=)[^>]*\/?>/gi, "")
    .replace(
      /<meta\b(?=[^>]*\bproperty=["']og:(?:title|description|locale|url|type|image)["'])[^>]*\/?>/gi,
      "",
    )
    .replace(
      /<meta\b(?=[^>]*\bname=["']twitter:(?:title|description|image)["'])[^>]*\/?>/gi,
      "",
    )
    .replace(/<script\b(?=[^>]*\bdata-route-seo=["']true["'])[^>]*>[\s\S]*?<\/script>/gi, "");

  document = document.replace("</head>", `${head}\n  </head>`);
  document = document.replace(
    /<div id="root"\s*>\s*<\/div>/,
    `<div id="root" data-prerendered-path="${route}">${html}</div>`,
  );

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, document);
}

function getOutputPathForRoute(route) {
  if (route === "/") {
    return templatePath;
  }
  const cleanRoute = route.replace(/^\/+|\/+$/g, "");
  return resolve(root, "dist", cleanRoute, "index.html");
}

for (const route of getPrerenderRoutes()) {
  renderRoute(route, getOutputPathForRoute(route));
}

const { sitemapXml, robotsTxt, llmsTxt } = generateStaticArtifacts();
writeFileSync(resolve(root, "dist/sitemap.xml"), sitemapXml);
writeFileSync(resolve(root, "dist/robots.txt"), robotsTxt);
writeFileSync(resolve(root, "dist/llms.txt"), llmsTxt);

rmSync(resolve(root, "dist-ssr"), { recursive: true, force: true });
