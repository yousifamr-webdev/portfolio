import { AnimatePresence, LayoutGroup, MotionConfig } from "framer-motion";
import type { ReactElement } from "react";
import { Route, Routes, useLocation, useParams } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Footer from "./components/footer/Footer";
import IntroOverlay from "./components/intro/IntroOverlay";
import Navbar from "./components/navigation/Navbar";
import ReferralBanner from "./components/ui/ReferralBanner";
import ScrollToTop from "./components/ScrollToTop";
import { usePersona } from "./context/PersonaContext";
import { ReferralProvider } from "./context/ReferralContext";
import CaseStudyPage from "./pages/CaseStudyPage";
import LinksPage from "./pages/LinksPage";
import PortfolioHome from "./pages/PortfolioHome";
import { isCaseStudyRoute, isLinksRoute } from "./utils/routes";
import { Analytics } from "@vercel/analytics/react";

function App(): ReactElement {
  return (
    <MotionConfig reducedMotion="user">
      <ReferralProvider>
        <LayoutGroup>
          <SiteShell />
          <Analytics />
        </LayoutGroup>
      </ReferralProvider>
    </MotionConfig>
  );
}

function SiteShell() {
  const { isIntroComplete, persona } = usePersona();
  const { pathname } = useLocation();
  const isCaseStudy = isCaseStudyRoute(pathname);
  const isLinks = isLinksRoute(pathname);
  const showIntro = !isIntroComplete && !isCaseStudy && !isLinks;
  const showChrome = (persona !== null || isCaseStudy) && !isLinks;

  return (
    <>
      <ScrollToTop />
      <div inert={showIntro}>
        {showChrome && (
          <div className="sticky top-0 z-40 w-full">
            <Navbar />
            <ReferralBanner />
          </div>
        )}
        <Routes>
          <Route path="/links" element={<LinksPage />} />
          <Route path="/ar/links" element={<LinksPage />} />
          <Route path="/case-study/:slug" element={<CaseStudyContent />} />
          <Route path="/ar/case-study/:slug" element={<CaseStudyContent />} />
          <Route path="/ar" element={<PortfolioHome />} />
          <Route path="*" element={<PortfolioHome />} />
        </Routes>
        {!isLinks && <Footer />}
      </div>
      <AnimatePresence>
        {showIntro && <IntroOverlay key="intro" />}
      </AnimatePresence>
      <Analytics />
    </>
  );
}

function CaseStudyContent() {
  const { slug = "" } = useParams();
  return <CaseStudyPage slug={slug} />;
}

export default App;
