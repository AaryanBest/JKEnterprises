import React, { useState } from 'react';
import { STITCH_ASSETS } from '../data/catalog';

interface FooterProps {
  onNavigateRoute: (path: string, sectionId?: string) => void;
  onOpenPolicy: (policyId: 'terms' | 'iso' | 'privacy') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateRoute, onOpenPolicy }) => {
  const [logoError, setLogoError] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string, sectionId?: string) => {
    e.preventDefault();
    onNavigateRoute(path, sectionId);
  };

  return (
    <footer className="w-full bg-blue-950 text-neutral-200 border-t border-blue-900">
      <div className="max-w-[1240px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-blue-900">
          <div className="space-y-4 md:col-span-1">
            {!logoError ? (
              <div className="inline-flex items-center bg-surface-white px-3 py-1.5 rounded">
                <img
                  src={STITCH_ASSETS.logo}
                  alt="JK Enterprises"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-8 w-auto object-contain"
                />
              </div>
            ) : (
              <span className="font-display text-[1.25rem] font-bold text-white tracking-tight block">
                JK Enterprises
              </span>
            )}
            <p className="text-[14px] leading-[1.55] text-neutral-400">
              Precision engineering instrumentation, industrial compliance calibration, and global
              procurement solutions.
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="text-[14px] font-bold text-white uppercase tracking-wider">
              Navigation
            </div>
            <ul className="space-y-1.5 text-[14px] text-neutral-400">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleNav(e, '/')}
                  className="hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/trading"
                  onClick={(e) => handleNav(e, '/trading')}
                  className="hover:text-white transition-colors"
                >
                  Trading Division
                </a>
              </li>
              <li>
                <a
                  href="/instruments"
                  onClick={(e) => handleNav(e, '/instruments')}
                  className="hover:text-white transition-colors"
                >
                  Instruments &amp; Measurement
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => handleNav(e, '/', 'about')}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, '/contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="text-[14px] font-bold text-white uppercase tracking-wider">
              Divisions
            </div>
            <ul className="space-y-2 text-[14px] text-neutral-400">
              <li>
                <span className="text-neutral-200 text-[13px] font-medium block">
                  Industrial Supply:
                </span>
                supply@jkenterprises.com
              </li>
              <li>
                <span className="text-neutral-200 text-[13px] font-medium block">
                  Calibration Lab:
                </span>
                lab@jkenterprises.com
              </li>
              <li>
                <span className="text-neutral-200 text-[13px] font-medium block">
                  Export &amp; Customs:
                </span>
                trade@jkenterprises.com
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="text-[14px] font-bold text-white uppercase tracking-wider">
              Headquarters
            </div>
            <p className="text-[14px] leading-[1.6] text-neutral-400 tabular-nums">
              Engineering Complex, Sector 4
              <br />
              Industrial Corridor Hub
              <br />
              Direct Inquiries: +1 (800) 555-0199
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[14px] text-neutral-400">
          <p>© 2026 JK Enterprises. All industrial rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenPolicy('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Compliance &amp; Terms
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('iso')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              ISO Certification
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
