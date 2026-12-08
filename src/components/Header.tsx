import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STITCH_ASSETS } from '../data/catalog';

interface HeaderProps {
  currentPath: string;
  activeSection: string;
  onNavigateRoute: (path: string, sectionId?: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  path: string;
  sectionId?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'trading', label: 'Trading', path: '/trading' },
  { id: 'instruments', label: 'Instruments', path: '/instruments' },
  { id: 'about', label: 'About us', path: '/', sectionId: 'about' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  activeSection,
  onNavigateRoute,
}) => {
  const [logoError, setLogoError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isNavItemActive = (item: NavItem): boolean => {
    if (item.path === '/trading') return currentPath === '/trading';
    if (item.path === '/instruments') return currentPath === '/instruments';
    if (currentPath !== '/') return false;
    if (item.sectionId) {
      return activeSection === item.sectionId;
    }
    return activeSection !== 'about';
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateRoute(item.path, item.sectionId);
  };

  const isContactActive = currentPath === '/contact';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-white/95 backdrop-blur-md border-b border-neutral-200">
      <div className="h-20 max-w-[1240px] mx-auto px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigateRoute('/');
          }}
          className="flex items-center shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-4 rounded"
          aria-label="JK Enterprises Home"
        >
          {!logoError ? (
            <img
              src={STITCH_ASSETS.logo}
              alt="JK Enterprises"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-9 sm:h-10 w-auto object-contain"
            />
          ) : (
            <span className="font-display text-lg font-extrabold tracking-tight text-neutral-900">
              JK Enterprises
            </span>
          )}
        </a>

        {/* Zone 2: Primary navigation links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = isNavItemActive(item);
            const href = item.sectionId ? `/#${item.sectionId}` : item.path;
            return (
              <a
                key={item.id}
                href={href}
                onClick={(e) => handleLinkClick(e, item)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-red-500 after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-blue-600 after:w-full'
                    : 'text-[#464652] hover:text-neutral-900 after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigateRoute('/contact');
            }}
            aria-current={isContactActive ? 'page' : undefined}
            className={`inline-flex items-center justify-center px-6 py-2.5 rounded-lg text-white text-[15px] font-medium whitespace-nowrap shrink-0 transition-all shadow-[0_1px_2px_rgba(18,20,61,0.06)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 ${
              isContactActive
                ? 'bg-blue-800 ring-2 ring-blue-600/25'
                : 'bg-blue-600 hover:bg-blue-500 active:bg-blue-700'
            }`}
          >
            Contact us
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-neutral-200 text-neutral-800 hover:bg-neutral-100 transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-surface-white px-6 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item);
              const href = item.sectionId ? `/#${item.sectionId}` : item.path;
              return (
                <a
                  key={item.id}
                  href={href}
                  onClick={(e) => handleLinkClick(e, item)}
                  className={`py-3 px-3 rounded-lg text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-neutral-800 hover:bg-neutral-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigateRoute('/contact');
              }}
              className={`py-3 px-3 rounded-lg text-[15px] font-medium transition-colors ${
                isContactActive
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-neutral-800 hover:bg-neutral-100'
              }`}
            >
              Contact us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
