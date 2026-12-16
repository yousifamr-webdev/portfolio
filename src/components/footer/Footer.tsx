import { ArrowUp, ArrowUpRight, Check, Code2, Copy, Mail } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { usePersona } from "../../context/PersonaContext";
import { getNavigationLinks } from "../../data/navigation";
import { getPortfolioData } from "../../data/portfolioData";
import { getHomepageUiCopy } from "../../data/uiCopy";
import { isHomeRoute, localizePath } from "../../utils/routes";
import { scrollToElement } from "../../utils/scroll";
import { PersonalLogo } from "../ui/Logo";
import { FacebookIcon, GitHubIcon, InstagramIcon, LinkedInIcon } from "../ui/SocialIcons";
import { WatermarkMonogram } from "../ui/WatermarkMonogram";



export default function Footer() {
  const { language } = useLanguage();
  const { persona } = usePersona();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = isHomeRoute(location.pathname);
  const homePath = localizePath("/", language);
  const [isCopied, setIsCopied] = useState(false);
  const links = getNavigationLinks(persona === "recruiter", language);
  const data = getPortfolioData(language);
  const copy = getHomepageUiCopy(language).footer;
  const { footer, identity } = data;
  const email = identity.email;

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    event.preventDefault();
    navigate(homePath, { state: { scrollTo: "#top" } });
  };

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();

    if (!isHome) {
      navigate(homePath, { state: { scrollTo: href } });
      return;
    }

    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.querySelector<HTMLElement>(href);
    if (target) scrollToElement(target);
  };

  const copyEmail = () => {
    void navigator.clipboard.writeText(email).then(() => {
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 1800);
    });
  };

  return (
    <footer className="relative border-t border-border bg-surface/60 sm:backdrop-blur-md overflow-hidden">
      <WatermarkMonogram
        variant="ghost"
        className="pointer-events-none z-0 sm:w-[250%] lg:w-[50%] min-w-[1000px] top-[5%] -right-[120%] sm:-top-[40%] sm:-right-[120%] lg:-top-[75%] lg:-right-[10%]"
      />
      {/* Top Main Grid */}
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 py-16 md:px-10 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
        {/* Brand Column */}
        <div className="flex flex-col">
          <Link
            className="group flex items-center gap-3.5 text-text-base transition-opacity hover:opacity-90"
            to={homePath}
            onClick={handleLogoClick}
          >
            <span className="shrink-0 text-accent">
              <PersonalLogo tight className="h-9 w-9 text-accent" aria-hidden="true" />
            </span>
            <div dir="ltr" className="flex flex-col select-none">
              <span className="text-sm font-semibold text-center tracking-[0.32em] [word-spacing:-0.22em] text-text-base uppercase pl-[0.32em] whitespace-nowrap">
                YOUSIF AMR
              </span>
              <p className="text-[8px] font-semibold text-center uppercase tracking-[0.32em] text-text-muted pl-[0.38em]">
                Web Development
              </p>
            </div>
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-relaxed text-text-muted">
            {footer.tagline}
          </p>
        </div>

        {/* Navigation Column */}
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-text-muted">
            {copy.exploreHeading}
          </h2>
          <nav aria-label={copy.footerNavAriaLabel} className="mt-5 grid gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                className="w-fit text-sm text-text-muted transition-colors hover:text-accent hover:translate-x-1 rtl:hover:-translate-x-1 duration-200"
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Engineering & Colophon Column */}
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-text-muted">
            {copy.engineeringHeading}
          </h2>
          <div className="mt-5 flex flex-col gap-3.5">
            <a
              href={footer.sourceRepoUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-between rounded-xl border border-border/80 bg-surface/80 p-3 text-xs font-medium text-text-base transition-colors hover:border-accent hover:bg-surface-elevated"
            >
              <div className="flex items-center gap-2.5">
                <Code2 size={16} className="text-accent" />
                <span>{copy.viewSourceCode}</span>
              </div>
              <ArrowUpRight
                size={14}
                className="text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              />
            </a>

            <div className="rounded-xl border border-border/60 bg-surface/40 p-3 text-xs text-text-muted">
              <p className="font-semibold text-text-base">{copy.builtWith}</p>
              <p dir="ltr" className="mt-1">
                {footer.colophon}
              </p>
            </div>
          </div>
        </div>

        {/* Connect Column */}
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-text-muted">
            {copy.connectHeading}
          </h2>

          {/* Quick Copy Email Box */}
          <div className="mt-5 flex items-center justify-between rounded-xl border border-border/80 bg-surface/80 p-2 ps-3 text-xs">
            <span dir="ltr" className="truncate text-text-muted select-all">{email}</span>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={copy.copyEmailAriaLabel}
              className="ms-2 inline-flex items-center gap-1.5 rounded-lg bg-surface-elevated px-2.5 py-1.5 font-medium text-text-base transition-colors hover:border-accent hover:text-accent shrink-0"
            >
              {isCopied ? (
                <Check size={13} className="text-accent" />
              ) : (
                <Copy size={13} />
              )}
              <span>{isCopied ? copy.copiedLabel : copy.copyLabel}</span>
            </button>
          </div>

          {/* Social Network Icon Row (Real Icons) */}
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface/70 text-text-muted transition-colors hover:border-accent hover:bg-surface-elevated hover:text-accent"
              href={identity.github}
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface/70 text-text-muted transition-colors hover:border-accent hover:bg-surface-elevated hover:text-accent"
              href={identity.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface/70 text-text-muted transition-colors hover:border-accent hover:bg-surface-elevated hover:text-accent"
              href={identity.facebook}
              target="_blank"
              rel="noreferrer"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface/70 text-text-muted transition-colors hover:border-accent hover:bg-surface-elevated hover:text-accent"
              href={identity.instagram}
              target="_blank"
              rel="noreferrer"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              aria-label={copy.copyEmailAriaLabel}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface/70 text-text-muted transition-colors hover:border-accent hover:bg-surface-elevated hover:text-accent"
              href={`mailto:${email}`}
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="relative z-10 border-t border-border/80 bg-surface/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 text-xs text-text-muted sm:flex-row md:px-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-center sm:text-start">
            <span>
              © {new Date().getFullYear()} {identity.name}. {copy.rightsReserved}
            </span>
            <span className="hidden sm:inline text-border">•</span>
            <span>{footer.location}</span>
          </div>

          <button
            className="group inline-flex items-center gap-2 font-medium text-text-base transition-colors hover:text-accent"
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <span>{copy.backToTop}</span>
            <div className="flex h-6 w-6 items-center justify-center rounded-full border border-border bg-surface transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:border-accent">
              <ArrowUp
                size={12}
                className="text-text-muted group-hover:text-accent"
              />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
