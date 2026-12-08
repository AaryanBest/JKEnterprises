import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { IntroSection } from '../components/IntroSection';
import { TradingSection } from '../components/TradingSection';
import { InstrumentsSection } from '../components/InstrumentsSection';
import { AboutSection } from '../components/AboutSection';
import { BrandsSection } from '../components/BrandsSection';
import { ContactSection } from '../components/ContactSection';
import type { InterestDivision } from '../data/catalog';

interface HomePageProps {
  onNavigateRoute: (path: string, sectionId?: string) => void;
  onSelectInquiry: (division: InterestDivision, lineItemContext?: string) => void;
  selectedInterest: InterestDivision;
  onInterestChange: (division: InterestDivision) => void;
  attachedContext: string | null;
  onClearContext: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigateRoute,
  onSelectInquiry,
  selectedInterest,
  onInterestChange,
  attachedContext,
  onClearContext,
}) => {
  const handleHomeSectionNavigate = (sectionId: string) => {
    if (sectionId === 'trading') {
      onNavigateRoute('/trading');
      return;
    }
    if (sectionId === 'instruments') {
      onNavigateRoute('/instruments');
      return;
    }
    onNavigateRoute('/', sectionId);
  };

  return (
    <>
      <HeroSection onNavigate={handleHomeSectionNavigate} />
      <IntroSection onNavigate={(id) => onNavigateRoute('/', id)} />
      <TradingSection
        onSelectInquiry={onSelectInquiry}
        onOpenFullPage={() => onNavigateRoute('/trading')}
      />
      <InstrumentsSection
        onSelectInquiry={onSelectInquiry}
        onOpenFullPage={() => onNavigateRoute('/instruments')}
      />
      <AboutSection />
      <BrandsSection onSelectInquiry={onSelectInquiry} />
      <ContactSection
        selectedInterest={selectedInterest}
        onInterestChange={onInterestChange}
        attachedContext={attachedContext}
        onClearContext={onClearContext}
      />
    </>
  );
};
