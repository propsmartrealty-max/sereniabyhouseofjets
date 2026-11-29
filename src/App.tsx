import { useState } from 'react';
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

export function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryInterest, setEnquiryInterest] = useState<string | undefined>(undefined);

  const handleOpenEnquiry = (interest?: string) => {
    setEnquiryInterest(interest);
    setEnquiryOpen(true);
  };

  return (
    <ContentProvider>
      <div className="min-h-screen bg-[#FAF7F2] text-[#142021]">
        <Navbar onOpenEnquiry={handleOpenEnquiry} />
        <main>
          <Hero onOpenEnquiry={handleOpenEnquiry} />
          <HighlightsAndPricing onOpenEnquiry={handleOpenEnquiry} />
          <FloorPlansAndSimplex onOpenEnquiry={handleOpenEnquiry} />
          <AmenitiesAndGallery />
          <DeveloperAndLocation onOpenEnquiry={handleOpenEnquiry} />
          <BookingFaqFooter onOpenEnquiry={handleOpenEnquiry} />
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
