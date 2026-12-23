import { useState, useEffect } from 'react';
import { ContentProvider } from './context/ContentContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HighlightsAndPricing } from './components/HighlightsAndPricing';
import { FloorPlansAndSimplex } from './components/FloorPlansAndSimplex';
import { AmenitiesAndGallery } from './components/AmenitiesAndGallery';
import { DeveloperAndLocation } from './components/DeveloperAndLocation';
import { KnowledgeHub } from './components/KnowledgeHub';
import { BookingFaqFooter } from './components/BookingFaqFooter';
import { EnquiryModal } from './components/EnquiryModal';
import { ContentStudioModal } from './components/ContentStudioModal';
import { SeoLandingPage } from './components/SeoLandingPage';
import { ScrollProgress } from './components/ScrollProgress';
import { SEO_ROUTES } from './data/seoRoutes';
import { EDITORIAL_ROUTES } from './data/editorialContent';

const ALL_ROUTES = [...SEO_ROUTES, ...EDITORIAL_ROUTES];

const HOME_TITLE = 'Serenia by House of JETS | Kiwale, PCMC Pune';
const HOME_DESC =
  'Serenia Kiwale by House of Jets (Serenia Jets) — 10-acre luxury residential project in Kiwale, Pimpri-Chinchwad, Pune by Jitendra (Jeetendra) Kapoor, Shobha Kapoor, Ekta Kapoor & Tusshar Kapoor. 2 & 3 BHK & Tower C Sky Simplexes. MahaRERA PM1260002602794.';

const SECTION_ROUTES: Record<string, string> = {
  '/design': 'highlights',
  '/homes': 'configurations',
  '/plans': 'floor-plans',
  '/sky-villas': 'simplex',
  '/podium': 'amenities',
  '/neighbourhood': 'location',
  '/queries': 'faq',
  '/enquire': 'enquire',
};

function normalizePath(p: string) {
  if (p.length > 1 && p.endsWith('/')) return p.slice(0, -1);
  return p || '/';
}

function scrollToSection(sectionId: string) {
  window.setTimeout(() => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 60);
}

export function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryInterest, setEnquiryInterest] = useState<string | undefined>(undefined);
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState({}, '', normalizePath(window.location.pathname));
    }
    const initialSection = SECTION_ROUTES[currentPath];
    if (initialSection) {
      scrollToSection(initialSection);
    }
    const onPopState = () => {
      const next = normalizePath(window.location.pathname);
      setCurrentPath(next);
      const section = SECTION_ROUTES[next];
      if (section) scrollToSection(section);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const activeRoute = ALL_ROUTES.find((r) => r.path === currentPath);

  useEffect(() => {
    const title = activeRoute ? activeRoute.title : HOME_TITLE;
    const desc = activeRoute ? activeRoute.metaDescription : HOME_DESC;
    const canonical = activeRoute
      ? activeRoute.canonicalUrl
      : 'https://sereniabyhouseofjets.in/';

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonical);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonical);
  }, [activeRoute]);

  const navigate = (path: string) => {
    const clean = normalizePath(path);
    if (clean !== currentPath) {
      window.history.pushState({}, '', clean);
      setCurrentPath(clean);
    }
    const section = SECTION_ROUTES[clean];
    if (section) {
      scrollToSection(section);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenEnquiry = (interest?: string) => {
    setEnquiryInterest(interest);
    setEnquiryOpen(true);
  };

  return (
    <ContentProvider>
      <div className="min-h-screen bg-[#FAF7F2] text-[#142021]">
        <ScrollProgress />
        <Navbar onOpenEnquiry={handleOpenEnquiry} onNavigate={navigate} />
        <main>
          {activeRoute ? (
            <SeoLandingPage
              route={activeRoute}
              onNavigate={navigate}
              onOpenEnquiry={handleOpenEnquiry}
            />
          ) : (
            <>
              <Hero onOpenEnquiry={handleOpenEnquiry} onNavigate={navigate} />
              <HighlightsAndPricing onOpenEnquiry={handleOpenEnquiry} />
              <FloorPlansAndSimplex onOpenEnquiry={handleOpenEnquiry} />
              <AmenitiesAndGallery />
              <DeveloperAndLocation onOpenEnquiry={handleOpenEnquiry} />
              <KnowledgeHub onNavigate={navigate} />
              <BookingFaqFooter onOpenEnquiry={handleOpenEnquiry} onNavigate={navigate} />
            </>
          )}
        </main>
        <EnquiryModal
          isOpen={enquiryOpen}
          initialInterest={enquiryInterest}
          onClose={() => setEnquiryOpen(false)}
        />
        <ContentStudioModal />
      </div>
    </ContentProvider>
  );
}

export default App;
