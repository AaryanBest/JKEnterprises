import React from 'react';
import { ArrowRight } from 'lucide-react';

interface IntroSectionProps {
  onNavigate: (sectionId: string) => void;
}

const BASELINE_METRICS = [
  { value: '25+', label: 'Years Active in Distribution' },
  { value: '420+', label: 'Enterprise Accounts Maintained' },
  { value: '18', label: 'Territories & Regions Served' },
];

export const IntroSection: React.FC<IntroSectionProps> = ({ onNavigate }) => {
  return (
    <section id="intro" className="w-full bg-surface-tint py-16 md:py-24">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col">
            <span className="text-[13px] uppercase tracking-wider text-blue-600 mb-2 font-bold">
              Organizational Baseline
            </span>
            <h2 className="font-display text-[2.25rem] md:text-[3rem] leading-[1.1] tracking-[-0.01em] font-bold text-neutral-900 mb-6 text-balance">
              A <span className="text-blue-600">25</span>-year supplier to{' '}
              <span className="text-blue-600">process &amp; heavy industries</span>.
            </h2>
            <p className="text-[1.0625rem] leading-[1.65] text-neutral-600 max-w-xl mb-8">
              Headquartered along the Industrial Logistics Corridor, JK Enterprises operates as a
              dual-division industrial distribution and technical measurement partner—combining
              direct manufacturer sourcing with laboratory-grade calibration accountability.
            </p>
            <div>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-blue-600 hover:text-blue-800 transition-colors group"
              >
                <span>Read our story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {BASELINE_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="p-6 bg-surface-white rounded-lg shadow-sm border border-neutral-200/60"
              >
                <span className="block font-display text-[2.5rem] md:text-[2.75rem] text-neutral-900 leading-none mb-1.5 font-bold tabular-nums">
                  {metric.value}
                </span>
                <span className="text-[13px] font-medium text-neutral-600 uppercase tracking-wide">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
