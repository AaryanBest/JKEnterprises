import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PolicyModal } from './components/PolicyModal';
import { HomePage } from './pages/HomePage';
import { TradingPage } from './pages/TradingPage';
import { InstrumentsPage } from './pages/InstrumentsPage';
import { ContactPage } from './pages/ContactPage';
import type { InterestDivision } from './data/catalog';

type AppRoute = '/' | '/trading' | '/instruments' | '/contact';

const TRACKED_HOME_SECTIONS = ['hero', 'about'];
const ALLOWED_SECTION_IDS: ReadonlySet<string> = new Set([
  'hero',
  'intro',
  'trading',
  'instruments',
  'about',
  'brands',
  'contact',
  'trading-protocol',
  'calibration-schedule',
]);

function normalizePath(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/trading') return '/trading';
  if (cleaned === '/instruments') return '/instruments';
  if (cleaned === '/contact') return '/contact';
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<AppRoute>(() =>
    normalizePath(window.location.pathname)
  );
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedInterest, setSelectedInterest] = useState<InterestDivision>('Trading');
  const [attachedContext, setAttachedContext] = useState<string | null>(null);
  const [openPolicyId, setOpenPolicyId] = useState<'terms' | 'iso' | 'privacy' | null>(null);

  const scrollToElement = useCallback((sectionId: string) => {
    if (!ALLOWED_SECTION_IDS.has(sectionId)) return;
    const target = document.getElementById(sectionId);
    if (target) {
      const headerOffset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  const navigateRoute = useCallback(
    (rawPath: string, sectionId?: string) => {
      const nextPath = normalizePath(rawPath);
      const nextUrl = sectionId ? `${nextPath}#${sectionId}` : nextPath;

      if (
        window.location.pathname !== nextPath ||
        window.location.hash !== (sectionId ? `#${sectionId}` : '')
      ) {
        window.history.pushState({}, '', nextUrl);
      }

      if (nextPath !== currentPath) {
        setCurrentPath(nextPath);
        if (sectionId) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => scrollToElement(sectionId));
          });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (sectionId) {
        scrollToElement(sectionId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      if (nextPath === '/' && sectionId) {
        setActiveSection(sectionId);
      } else if (nextPath === '/') {
        setActiveSection('hero');
      }
    },
    [currentPath, scrollToElement]
  );

  const handleSelectInquiry = useCallback(
    (division: InterestDivision, lineItemContext?: string) => {
      setSelectedInterest(division);
      if (lineItemContext) {
        setAttachedContext(lineItemContext);
      }
      navigateRoute('/contact', 'contact');
    },
    [navigateRoute]
  );

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      setCurrentPath(nextPath);
      const hashId = window.location.hash.replace(/^#/, '');
      if (hashId) {
        requestAnimationFrame(() => scrollToElement(hashId));
      } else {
        window.scrollTo({ top: 0 });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [scrollToElement]);

  // Update browser document title per page
  useEffect(() => {
    if (currentPath === '/trading') {
      document.title = 'Trading | JK Enterprises';
    } else if (currentPath === '/instruments') {
      document.title = 'Instruments | JK Enterprises';
    } else if (currentPath === '/contact') {
      document.title = 'Contact Us | JK Enterprises';
    } else {
      document.title = 'Home | JK Enterprises — Trading & Instruments';
    }
  }, [currentPath]);

  // Track active section while scrolling Home
  useEffect(() => {
    if (currentPath !== '/') return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      let current = 'hero';
      for (const id of TRACKED_HOME_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPath]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-[#191c1f]">
      <Header
        currentPath={currentPath}
        activeSection={activeSection}
        onNavigateRoute={navigateRoute}
      />

      <main className="w-full pt-20 flex-1">
        {currentPath === '/trading' ? (
          <TradingPage
            onNavigateRoute={navigateRoute}
            onSelectInquiry={handleSelectInquiry}
          />
        ) : currentPath === '/instruments' ? (
          <InstrumentsPage
            onNavigateRoute={navigateRoute}
            onSelectInquiry={handleSelectInquiry}
          />
        ) : currentPath === '/contact' ? (
          <ContactPage
            onNavigateRoute={navigateRoute}
            selectedInterest={selectedInterest}
            onInterestChange={setSelectedInterest}
            attachedContext={attachedContext}
            onClearContext={() => setAttachedContext(null)}
          />
        ) : (
          <HomePage
            onNavigateRoute={navigateRoute}
            onSelectInquiry={handleSelectInquiry}
            selectedInterest={selectedInterest}
            onInterestChange={setSelectedInterest}
            attachedContext={attachedContext}
            onClearContext={() => setAttachedContext(null)}
          />
        )}
      </main>

      <Footer onNavigateRoute={navigateRoute} onOpenPolicy={setOpenPolicyId} />
      <PolicyModal policyId={openPolicyId} onClose={() => setOpenPolicyId(null)} />
    </div>
  );
}
