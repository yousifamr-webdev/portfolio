import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getLanguageFromPathname, localizePath, normalizeRoutePath } from "../utils/routes";

export type Language = "en" | "ar";
export type TextDirection = "ltr" | "rtl";

const LANGUAGE_STORAGE_KEY = "portfolio-language";
const ARABIC_FONT_LINK_ID = "portfolio-arabic-font";
const ARABIC_FONT_STYLESHEET_URL =
  "https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap";

interface LanguageContextValue {
  language: Language;
  dir: TextDirection;
  isArabic: boolean;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function isValidLanguage(value: unknown): value is Language {
  return value === "en" || value === "ar";
}

function readStoredLanguage(): Language | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isValidLanguage(stored) ? stored : null;
  } catch {
    return null;
  }
}

function writeStoredLanguage(language: Language): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function detectSystemLanguage(): Language {
  if (typeof navigator === "undefined") return "en";

  const primaryLocale = (
    navigator.languages?.[0] ??
    navigator.language ??
    ""
  )
    .trim()
    .toLowerCase();

  return primaryLocale === "ar" || primaryLocale.startsWith("ar-")
    ? "ar"
    : "en";
}

export function LanguageProvider({
  children,
  initialLanguage = "en",
}: {
  children: ReactNode;
  initialLanguage?: Language;
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const routeLanguage = getLanguageFromPathname(location.pathname);
  const [language, setLanguageState] = useState<Language>(initialLanguage);
  const hasCheckedInitialRedirect = useRef(false);

  // Sync language state whenever the URL prefix changes (including Back/Forward)
  useIsomorphicLayoutEffect(() => {
    setLanguageState(routeLanguage);
  }, [routeLanguage]);

  // On initial client load of an English route, redirect to /ar if user prefers Arabic
  useEffect(() => {
    if (hasCheckedInitialRedirect.current) return;
    hasCheckedInitialRedirect.current = true;

    if (routeLanguage !== "en") return;

    const stored = readStoredLanguage();
    const preferred = stored ?? detectSystemLanguage();
    if (preferred === "ar") {
      navigate(
        {
          pathname: localizePath(location.pathname, "ar"),
          search: location.search,
          hash: location.hash,
        },
        { replace: true },
      );
    }
  }, [
    location.hash,
    location.pathname,
    location.search,
    navigate,
    routeLanguage,
  ]);

  useIsomorphicLayoutEffect(() => {
    if (typeof document === "undefined") return;

    const root = document.documentElement;
    root.lang = language;
    root.dir = language === "ar" ? "rtl" : "ltr";

    if (
      language === "ar" &&
      !document.getElementById(ARABIC_FONT_LINK_ID)
    ) {
      const link = document.createElement("link");
      link.id = ARABIC_FONT_LINK_ID;
      link.rel = "stylesheet";
      link.href = ARABIC_FONT_STYLESHEET_URL;
      document.head.appendChild(link);
    }
  }, [language]);

  const setLanguage = useCallback(
    (nextLanguage: Language) => {
      writeStoredLanguage(nextLanguage);
      setLanguageState(nextLanguage);

      const targetPath = localizePath(location.pathname, nextLanguage);
      if (targetPath !== normalizeRoutePath(location.pathname)) {
        navigate({
          pathname: targetPath,
          search: location.search,
          hash: location.hash,
        });
      }
    },
    [location.hash, location.pathname, location.search, navigate],
  );

  const toggleLanguage = useCallback(() => {
    const nextLanguage: Language = language === "en" ? "ar" : "en";
    setLanguage(nextLanguage);
  }, [language, setLanguage]);

  const dir: TextDirection = language === "ar" ? "rtl" : "ltr";

  const value = useMemo(
    () => ({
      language,
      dir,
      isArabic: language === "ar",
      setLanguage,
      toggleLanguage,
    }),
    [dir, language, setLanguage, toggleLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
}
