import { useState, useEffect } from 'react';
import { ContentProvider } from './context/ContentContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HighlightsAndPricing } from './components/HighlightsAndPricing';
import { FloorPlansAndSimplex } from './components/FloorPlansAndSimplex';
import { AmenitiesAndGallery } from './components/AmenitiesAndGallery';
import { DeveloperAndLocation } from './components/DeveloperAndLocation';
import { BookingFaqFooter } from './components/BookingFaqFooter';
import { EnquiryModal } from './components/EnquiryModal';
import { ContentStudioModal } from './components/ContentStudioModal';
import { SeoLandingPage } from './components/SeoLandingPage';
import { ScrollProgress } from './components/ScrollProgress';
import { SEO_ROUTES } from './data/seoRoutes';

const HOME_TITLE = 'Serenia at Kiwale — High-Rise Residences & Sky Simplexes by House of Jets';
const HOME_DESC =
  'Ten acres of elevated living in Kiwale, Pimpri-Chinchwad. Explore 2 & 3 BHK residences and dual-level Tower C Simplex homes by House of Jets. MahaRERA PM1260002602794.';

function normalizePath(p: string) {
  if (p.length > 1 && p.endsWith('/')) return p.slice(0, -1);
  return p || '/';
}

export function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryInterest, setEnquiryInterest] = useState<string | undefined>(undefined);
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const onPopState = () => setCurrentPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const activeRoute = SEO_ROUTES.find((r) => r.path === currentPath);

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
        <Navbar onOpenEnquiry={handleOpenEnquiry} />
        <main>
          {activeRoute ? (
            <SeoLandingPage
              route={activeRoute}
              onNavigate={navigate}
              onOpenEnquiry={handleOpenEnquiry}
            />
          ) : (
            <>
              <Hero onOpenEnquiry={handleOpenEnquiry} />
              <HighlightsAndPricing onOpenEnquiry={handleOpenEnquiry} />
              <FloorPlansAndSimplex onOpenEnquiry={handleOpenEnquiry} />
              <AmenitiesAndGallery />
              <DeveloperAndLocation onOpenEnquiry={handleOpenEnquiry} />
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
