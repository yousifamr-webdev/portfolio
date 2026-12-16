import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MobileCaseStudyNav } from "../components/case-study/MobileCaseStudyNav";
import { SectionEyebrow } from "../components/ui/SectionEyebrow";
import { useLanguage } from "../context/LanguageContext";
import {
  getCaseStudy,
  type CaseStudySection,
} from "../data/caseStudies";
import { getPortfolioData } from "../data/portfolioData";
import { getCaseStudyUiCopy, type CaseStudyUiCopy } from "../data/uiCopy";
import { localizePath } from "../utils/routes";
import { NAVBAR_OFFSET, scrollToElement } from "../utils/scroll";
import { getCaseStudySeo, updatePageSeo } from "../utils/seo";

function CaseStudyBodySection({
  section,
  index,
  copy,
}: {
  section: CaseStudySection;
  index: number;
  copy: CaseStudyUiCopy;
}) {
  return (
    <section
      id={section.id}
      className="scroll-mt-24 rounded-2xl border border-border/80 bg-surface/60 p-5 sm:backdrop-blur-md sm:rounded-3xl sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        {String(index + 1).padStart(2, "0")} · {section.eyebrow}
      </p>
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-text-base sm:text-3xl">
        {section.title}
      </h2>
      <div className="mt-5 grid gap-4 text-sm leading-relaxed text-text-muted sm:text-base">
        {section.body.map((paragraph, paragraphIndex) => (
          <p key={`${section.id}-paragraph-${paragraphIndex}`}>{paragraph}</p>
        ))}
      </div>

      {section.bullets && section.bullets.length > 0 && (
        <ul className="mt-6 grid gap-3 text-sm text-text-muted">
          {section.bullets.map((bullet) => (
            <li
              key={bullet}
              className="rounded-xl border border-border/70 bg-surface-elevated/60 px-4 py-3"
            >
              {bullet}
            </li>
          ))}
        </ul>
      )}

      {section.stats && section.stats.length > 0 && (
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {section.stats.map((stat) => (
            <div
              key={`${stat.value}-${stat.label}`}
              className="rounded-xl border border-border/70 bg-surface-elevated/60 p-4"
            >
              <p className="text-2xl font-bold text-accent">{stat.value}</p>
              <p className="mt-1 text-xs text-text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      )}

      {section.decisions && section.decisions.length > 0 && (
        <div className="mt-7 grid gap-4">
          {section.decisions.map((decision, decisionIndex) => (
            <div
              key={`${section.id}-decision-${decisionIndex}`}
              className="rounded-xl border border-border/70 bg-surface-elevated/50 p-4 sm:p-5"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                    {copy.decisionLabel}
                  </p>
                  <p className="mt-1.5 text-sm text-text-base">
                    {decision.decision}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                    {copy.whyLabel}
                  </p>
                  <p className="mt-1.5 text-sm text-text-muted">
                    {decision.why}
                  </p>
                </div>
                {decision.tradeoff && (
                  <div className="sm:col-span-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                      {copy.tradeoffLabel}
                    </p>
                    <p className="mt-1.5 text-sm text-text-muted">
                      {decision.tradeoff}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {section.image && (
        <figure className="mt-7 overflow-hidden rounded-2xl border border-border/70 bg-canvas">
          <img
            src={section.image.src}
            alt={section.image.alt}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-cover"
          />
          {section.image.caption && (
            <figcaption className="border-t border-border/70 px-4 py-3 text-xs text-text-muted">
              {section.image.caption}
            </figcaption>
          )}
        </figure>
      )}
    </section>
  );
}

function CaseStudyNotFound({
  copy,
  homePath,
}: {
  copy: CaseStudyUiCopy;
  homePath: string;
}) {
  return (
    <main className="relative z-10 mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-6 py-20 text-center">
      <SectionEyebrow>{copy.eyebrow}</SectionEyebrow>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-text-base sm:mt-2.5 sm:text-5xl">
        {copy.notFoundHeading}
      </h1>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-text-muted sm:text-base">
        {copy.notFoundBody}
      </p>
      <Link
        to={homePath}
        state={{ scrollTo: "#projects" }}
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast transition-opacity hover:opacity-90"
      >
        <ArrowDownLeft size={16} className="rtl:scale-x-[-1]" />
        {copy.backToProjects}
      </Link>
    </main>
  );
}

export default function CaseStudyPage({ slug }: { slug: string }) {
  const { language } = useLanguage();
  const homePath = localizePath("/", language);
  const copy = getCaseStudyUiCopy(language);
  const caseStudy = getCaseStudy(slug, language);
  const data = getPortfolioData(language);
  const firstSectionId = caseStudy?.sections[0]?.id ?? "";
  const [activeSectionState, setActiveSectionState] = useState<{
    slug: string;
    sectionId: string;
  }>({
    slug,
    sectionId: firstSectionId,
  });
  const activeSection =
    activeSectionState.slug === slug
      ? activeSectionState.sectionId
      : firstSectionId;
  const project = caseStudy
    ? data.projects.find(
        (portfolioProject) => portfolioProject.id === caseStudy.projectId,
      )
    : undefined;

  useEffect(() => updatePageSeo(getCaseStudySeo(slug, language)), [language, slug]);

  useEffect(() => {
    const routeCaseStudy = getCaseStudy(slug, language);
    if (!routeCaseStudy) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          );
        if (visibleSections[0]) {
          setActiveSectionState({
            slug,
            sectionId: visibleSections[0].target.id,
          });
        }
      },
      { rootMargin: `-${NAVBAR_OFFSET}px 0px -65% 0px` },
    );

    routeCaseStudy.sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [language, slug]);

  const handleSelectSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      scrollToElement(target);
      setActiveSectionState({ slug, sectionId });
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-canvas text-text-base">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-architectural-grid [contain:paint] max-sm:[mask-image:none] md:[mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_60%,transparent_100%)] [transform:translate3d(0,0,0)]"
      />
      {caseStudy ? (
        <>
          <main className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-28 pt-6 sm:px-6 sm:pt-10 md:px-10 lg:pb-20">
          <Link
            to={homePath}
            state={{ scrollTo: "#projects" }}
            className="inline-flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-accent"
          >
            <ArrowDownLeft size={16} className="rtl:scale-x-[-1]" />
            {copy.backToProjects}
          </Link>

          <div className="mt-8 rounded-2xl border border-border/80 bg-surface/60 p-5 sm:backdrop-blur-md sm:rounded-3xl sm:p-8 lg:p-12">
            <SectionEyebrow>{copy.eyebrow}</SectionEyebrow>
            <h1 className="mt-2 max-w-4xl text-3xl font-bold tracking-tight text-text-base sm:mt-2.5 sm:text-5xl md:text-6xl">
              {caseStudy.title}
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-text-muted sm:text-lg">
              {caseStudy.tagline}
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: copy.roleLabel, value: caseStudy.meta.role },
                { label: copy.timelineLabel, value: caseStudy.meta.timeline },
                { label: copy.typeLabel, value: caseStudy.meta.type },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-border/70 bg-surface-elevated/50 p-4"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-text-base">
                    {item.value}
                  </p>
                </div>
              ))}
              <div className="rounded-xl border border-border/70 bg-surface-elevated/50 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                  {copy.toolsLabel}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {caseStudy.meta.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-border/70 bg-surface px-2.5 py-1 text-[10px] font-medium text-text-base"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {(project?.liveUrl || project?.githubUrl) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-surface-elevated/70 px-4 py-2.5 text-sm font-semibold text-text-base transition-colors hover:border-accent hover:text-accent"
                  >
                    {copy.liveProjectCta}
                    <ArrowUpRight size={15} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-surface-elevated/70 px-4 py-2.5 text-sm font-semibold text-text-base transition-colors hover:border-accent hover:text-accent"
                  >
                    {copy.sourceCta}
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
            <aside className="hidden lg:block">
              <nav
                aria-label={copy.sectionsNavAriaLabel}
                className="sticky top-[calc(76px+2rem)] rounded-2xl border border-border/80 bg-surface/60 p-4 sm:backdrop-blur-md"
              >
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-text-muted">
                  {copy.onThisPage}
                </p>
                <ul className="grid gap-1">
                  {caseStudy.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        aria-current={
                          activeSection === section.id ? "location" : undefined
                        }
                        onClick={(event) => {
                          event.preventDefault();
                          handleSelectSection(section.id);
                        }}
                        className={`block rounded-lg px-3 py-2 text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          activeSection === section.id
                            ? "bg-surface-elevated text-accent"
                            : "text-text-muted hover:text-text-base"
                        }`}
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="grid min-w-0 gap-5">
              {caseStudy.sections.map((section, index) => (
                <CaseStudyBodySection
                  key={section.id}
                  section={section}
                  index={index}
                  copy={copy}
                />
              ))}

              <div className="rounded-2xl border border-border/80 bg-surface/60 p-6 sm:backdrop-blur-md sm:rounded-3xl sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {copy.nextStepEyebrow}
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-text-base sm:text-3xl">
                  {copy.nextStepHeading}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted">
                  {copy.nextStepBody}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to={homePath}
                    state={{ scrollTo: "#projects" }}
                    className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-surface-elevated/70 px-4 py-2.5 text-sm font-semibold text-text-base transition-colors hover:border-accent hover:text-accent"
                  >
                    <ArrowDownLeft size={16} className="rtl:scale-x-[-1]" />
                    {copy.backToProjects}
                  </Link>
                  <Link
                    to={homePath}
                    state={{ scrollTo: "#contact" }}
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-contrast transition-opacity hover:opacity-90"
                  >
                    {copy.letsTalkCta}
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          </main>
          <MobileCaseStudyNav
            key={slug}
            sections={caseStudy.sections}
            activeSection={activeSection}
            onSelectSection={handleSelectSection}
          />
        </>
      ) : (
        <CaseStudyNotFound copy={copy} homePath={homePath} />
      )}
    </div>
  );
}

