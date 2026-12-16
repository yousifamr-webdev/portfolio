import type { Language } from "../context/LanguageContext";

export function normalizeRoutePath(pathname: string): string {
  if (!pathname) return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function getLanguageFromPathname(pathname: string): Language {
  const normalized = normalizeRoutePath(pathname);
  return normalized === "/ar" || normalized.startsWith("/ar/") ? "ar" : "en";
}

export function stripLanguagePrefix(pathname: string): string {
  const normalized = normalizeRoutePath(pathname);
  if (normalized === "/ar") return "/";
  if (normalized.startsWith("/ar/")) return normalized.slice(3);
  return normalized;
}

export function localizePath(pathname: string, language: Language): string {
  const base = stripLanguagePrefix(pathname);
  if (language === "en") return base;
  return base === "/" ? "/ar" : `/ar${base}`;
}

export function isLinksRoute(pathname: string): boolean {
  return stripLanguagePrefix(pathname) === "/links";
}

export function isCaseStudyRoute(pathname: string): boolean {
  return stripLanguagePrefix(pathname).startsWith("/case-study/");
}

export function isHomeRoute(pathname: string): boolean {
  const base = stripLanguagePrefix(pathname);
  return base !== "/links" && !base.startsWith("/case-study/");
}
