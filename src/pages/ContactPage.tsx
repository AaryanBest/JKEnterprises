import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ContactSection } from '../components/ContactSection';
import type { InterestDivision } from '../data/catalog';

interface ContactPageProps {
  onNavigateRoute: (path: string, sectionId?: string) => void;
  selectedInterest: InterestDivision;
  onInterestChange: (division: InterestDivision) => void;
  attachedContext: string | null;
  onClearContext: () => void;
}

const DESK_HIGHLIGHTS = [
  { metric: '24 Business Hours', label: 'Official Quotation & Datasheet Turnaround' },
  { metric: 'Mon – Fri · 08:30–18:00', label: 'Procurement & Calibration Lab Desk Hours' },
  { metric: '+1 (800) 555-0199', label: 'Direct Technical Dispatch Line' },
];

const DIVISION_DESKS = [
  {
    division: 'Trading' as InterestDivision,
    title: 'Industrial Supply & Trading Desk',
    email: 'procurement@jkenterprises.com',
    scope: 'Raw materials, mechanical spares, MV electrical switchgear, and ASME/DIN piping.',
    route: '/trading',
    routeLabel: 'Browse Trading catalog',
  },
  {
    division: 'Instruments' as InterestDivision,
    title: 'Calibration & Metrology Lab Desk',
    email: 'instruments@jkenterprises.com',
    scope: 'Pressure calibrators, flowmeters, thermal RTDs, gas analyzers, and ISO 17025 lab booking.',
    route: '/instruments',
    routeLabel: 'Browse Instruments catalog',
  },
  {
    division: 'Other' as InterestDivision,
    title: 'Export, Customs & Compliance Desk',
    email: 'trade@jkenterprises.com',
    scope: 'Incoterms 2020 freight consolidation, EN 10204 3.1 MTC verification, and multi-division RFPs.',
    route: '/',
    routeLabel: 'Return to Home',
  },
];

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigateRoute,
  selectedInterest,
  onInterestChange,
  attachedContext,
  onClearContext,
}) => {
  return (
    <div className="w-full">
      {/* Minimal Contact Page Header */}
      <section className="w-full bg-surface-white pt-8 lg:pt-10 pb-14 border-b border-neutral-200">
        <div className="max-w-[1240px] mx-auto px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[13px] text-neutral-600 mb-6"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('/');
              }}
              className="hover:text-blue-600 transition-colors"
            >
              Home
            </a>
            <span aria-hidden="true" className="text-neutral-400">
              /
            </span>
            <span className="text-neutral-900 font-medium">Contact Us</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-[13px] font-bold uppercase tracking-wider text-blue-600 mb-3">
              Technical Desk · Direct Inquiries
            </p>
            <h1 className="font-display text-[2.5rem] md:text-[3.5rem] leading-[1.06] tracking-[-0.02em] font-extrabold text-neutral-900 text-balance mb-5">
              Contact our procurement &amp; engineering desks.
            </h1>
            <p className="text-[1.125rem] leading-[1.65] text-neutral-600 max-w-2xl">
              Send line-item requisitions, request ISO-traceable instrument datasheets, or coordinate
              custom logistics with the dedicated JK Enterprises division lead.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-neutral-200">
            {DESK_HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <span className="font-display text-[1.25rem] font-bold text-neutral-900 block tabular-nums">
                  {item.metric}
                </span>
                <span className="text-[13px] text-neutral-600">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main RFP & Direct Inquiry Band */}
      <ContactSection
        selectedInterest={selectedInterest}
        onInterestChange={onInterestChange}
        attachedContext={attachedContext}
        onClearContext={onClearContext}
      />

      {/* Minimal Division Directory Band */}
      <section className="w-full bg-surface-tint py-16 border-t border-neutral-200">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-[13px] font-bold uppercase tracking-wider text-blue-600 block mb-1">
              Operational Desks
            </span>
            <h2 className="font-display text-[2rem] leading-[1.18] font-bold text-neutral-900">
              Direct department contacts
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DIVISION_DESKS.map((desk) => (
              <div
                key={desk.title}
                className="p-6 bg-surface-white rounded-lg border border-neutral-200 flex flex-col justify-between gap-6"
              >
                <div>
                  <h3 className="font-display text-[1.125rem] font-bold text-neutral-900 mb-1.5">
                    {desk.title}
                  </h3>
                  <p className="text-[14px] font-medium text-blue-600 mb-3">{desk.email}</p>
                  <p className="text-[14px] leading-[1.55] text-neutral-600">{desk.scope}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                  <button
                    type="button"
                    onClick={() => {
                      onInterestChange(desk.division);
                      const formEl = document.getElementById('contact');
                      if (formEl) {
                        const top = formEl.getBoundingClientRect().top + window.scrollY - 80;
                        window.scrollTo({ top, behavior: 'smooth' });
                      }
                    }}
                    className="text-[13px] font-medium text-neutral-800 hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    Select in form
                  </button>
                  <a
                    href={desk.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute(desk.route);
                    }}
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    <span>{desk.routeLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
