import type { Language } from "../context/LanguageContext";

interface NavigationLink {
  label: string;
  href: string;
}

const recruiterLinks: Record<Language, NavigationLink[]> = {
  en: [
    { label: "Overview", href: "#top" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  ar: [
    { label: "نظرة عامة", href: "#top" },
    { label: "المشاريع", href: "#projects" },
    { label: "الخبرة", href: "#experience" },
    { label: "المهارات", href: "#skills" },
    { label: "تواصل معايا", href: "#contact" },
  ],
};

const showcaseLinks: Record<Language, NavigationLink[]> = {
  en: [
    { label: "About", href: "#top" },
    { label: "Projects", href: "#projects" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],
  ar: [
    { label: "عنّي", href: "#top" },
    { label: "المشاريع", href: "#projects" },
    { label: "الخدمات", href: "#services" },
    { label: "إزاي بنشتغل", href: "#process" },
    { label: "تواصل معايا", href: "#contact" },
  ],
};

export const getNavigationLinks = (
  isRecruiter: boolean,
  language: Language = "en",
) => (isRecruiter ? recruiterLinks[language] : showcaseLinks[language]);
