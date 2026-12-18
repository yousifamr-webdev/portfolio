// src/pages/PortfolioHome.tsx
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { usePersona } from "../context/PersonaContext";
import ClientHero from "../components/hero/ClientHero";
import RecruiterHero from "../components/hero/RecruiterHero";
import ProjectsSection from "../components/sections/ProjectsSection";
import ClientServicesSection from "../components/sections/ClientServicesSection";
import ClientProcessSection from "../components/sections/ClientProcessSection";
import ExperienceTimeline from "../components/sections/ExperienceTimeline";
import TechStackBento from "../components/sections/TechStackBento";
import ContactSection from "../components/sections/ContactSection";
import { WatermarkMonogram } from "../components/ui/WatermarkMonogram";
import { DepthSeparator } from "../components/ui/DepthSeparator";
import { scrollToElement } from "../utils/scroll";
import { getHomeSeo, updatePageSeo } from "../utils/seo";

export default function PortfolioHome() {
  const { language } = useLanguage();
  const { view } = usePersona();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => updatePageSeo(getHomeSeo(language)), [language]);

  useEffect(() => {
    const scrollTarget = (location.state as { scrollTo?: unknown } | null)
      ?.scrollTo;
    if (typeof scrollTarget !== "string" || !/^#[\w-]+$/.test(scrollTarget)) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(scrollTarget.slice(1));
      if (target) scrollToElement(target);
      navigate(location.pathname, { replace: true, state: null });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.key, location.pathname, location.state, navigate]);

  return (
    <div className="relative flex flex-col w-full bg-canvas text-text-base overflow-x-hidden">
      {/* Drafting Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-architectural-grid [contain:paint] max-sm:[mask-image:none] md:[mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_60%,transparent_100%)] [transform:translate3d(0,0,0)]"
      />

      <main>
        {/* 1. HERO: Top-right quadrant crop */}
        <div className="relative z-10 w-full overflow-hidden">
          <WatermarkMonogram
            variant="ghost"
            className="sm:w-[150%] lg:w-[100%] min-w-[500px]  top-[5%] -right-[50%] sm:top-[5%] sm:-right-[20%] lg:-top-[5%] lg:right-[20%]"
          />
          <div id="top">
            {view === "VIEW_SHOWCASE" ? <ClientHero /> : <RecruiterHero />}
          </div>
        </div>

        <DepthSeparator variant="lift" />

        {/* 2. PROJECTS */}
        <div className="relative z-10 w-full">
          <ProjectsSection />
        </div>
        <DepthSeparator variant="sink" />

        {/* 3. SERVICES (VIEW_SHOWCASE) or EXPERIENCE (VIEW_TECHNICAL) */}
        {view === "VIEW_SHOWCASE" ? (
          <div className="relative z-10 w-full">
            <ClientServicesSection />
          </div>
        ) : (
          <div className="relative z-10 w-full overflow-hidden">
            <WatermarkMonogram
              variant="ghost"
              className="sm:w-[150%] lg:w-[100%] min-w-[560px]  top-[35%] -left-[15%] sm:top-[5%] sm:-left-[20%] lg:-top-[5%] lg:left-[20%]"
            />
            <ExperienceTimeline />
          </div>
        )}
        <DepthSeparator variant="lift" />
        {/* 4. PROCESS (VIEW_SHOWCASE) or TECH STACK (VIEW_TECHNICAL) */}
        <div className="relative z-10 w-full">
          {view === "VIEW_SHOWCASE" ? (
            <ClientProcessSection />
          ) : (
            <TechStackBento />
          )}
        </div>
        <DepthSeparator variant="sink" />
        {/* 5. CONTACT */}
        <div className="relative z-10 w-full">
          <ContactSection />
        </div>
      </main>
    </div>
  );
}
