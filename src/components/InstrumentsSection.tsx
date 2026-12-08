import React, { useState } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  INSTRUMENT_GROUPS,
  CALIBRATION_FRAMEWORK,
  type InterestDivision,
} from '../data/catalog';

interface InstrumentsSectionProps {
  onSelectInquiry: (division: InterestDivision, lineItemContext?: string) => void;
  onOpenFullPage?: () => void;
}

export const InstrumentsSection: React.FC<InstrumentsSectionProps> = ({
  onSelectInquiry,
  onOpenFullPage,
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const currentGroup = INSTRUMENT_GROUPS[activeTab];

  return (
    <section id="instruments" className="w-full bg-blue-900 text-white py-16 md:py-24">
      <div className="max-w-[1240px] mx-auto px-6">
        {/* Dark Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <span className="text-[13px] uppercase tracking-wider text-blue-300 mb-2 block font-bold tabular-nums">
              Division 02
            </span>
            <h2 className="font-display text-[2.25rem] md:text-[3rem] leading-[1.1] font-bold text-white mb-4">
              Instruments
            </h2>
            <p className="text-[1.25rem] leading-[1.6] text-blue-200">
              Precision measurement hardware, field pressure calibrators, Coriolis flowmeters, and
              hazardous-area analytical instrumentation supported by traceable calibration and
              commissioning.
            </p>
          </div>
          {onOpenFullPage && (
            <a
              href="/instruments"
              onClick={(e) => {
                e.preventDefault();
                onOpenFullPage();
              }}
              className="inline-flex items-center gap-1.5 text-[15px] font-medium text-blue-200 hover:text-white whitespace-nowrap shrink-0 group"
            >
              <span>View Instruments page</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          )}
        </div>

        {/* Spec Tabs & Ledger Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-start">
          {/* Left Tab Navigator */}
          <div
            className="lg:col-span-4 flex flex-col space-y-1"
            role="tablist"
            aria-label="Instrument Categories"
          >
            {INSTRUMENT_GROUPS.map((group, index) => {
              const isActive = activeTab === index;
              return (
                <button
                  key={group.groupCode}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`instrument-panel-${group.id}`}
                  onClick={() => setActiveTab(index)}
                  className={`w-full text-left p-4 rounded-lg font-display text-[1.125rem] font-bold transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isActive
                      ? 'bg-blue-800 text-white'
                      : 'text-blue-200 hover:bg-blue-950/50 hover:text-white'
                  }`}
                >
                  <span>{group.tabLabel}</span>
                  <ChevronRight
                    className={`w-5 h-5 shrink-0 transition-transform ${
                      isActive ? 'text-white translate-x-0.5' : 'text-blue-300'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Spec Sheet Panel */}
          <div
            id={`instrument-panel-${currentGroup.id}`}
            role="tabpanel"
            className="lg:col-span-8 bg-blue-950/70 p-6 md:p-8 rounded-lg border border-blue-800/70"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-blue-800 mb-4">
              <div>
                <div className="flex items-center gap-2 text-[13px] font-medium text-blue-300">
                  <span className="uppercase tracking-wider">{currentGroup.groupCode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentGroup.certification}</span>
                </div>
                <h3 className="font-display text-[1.25rem] md:text-[1.5rem] font-bold text-white mt-1">
                  {currentGroup.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectInquiry(
                    'Instruments',
                    `${currentGroup.groupCode} · ${currentGroup.title}`
                  )
                }
                className="px-4 py-2 rounded-lg bg-blue-800 hover:bg-blue-700 text-blue-50 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Request datasheet
              </button>
            </div>

            {/* Hairline Spec Table */}
            <div className="divide-y divide-blue-800/80 mb-6 text-[14px]">
              {currentGroup.specs.map((row) => (
                <div
                  key={row.label}
                  className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4"
                >
                  <span className="text-blue-300">{row.label}</span>
                  <span className="font-bold text-white sm:text-right tabular-nums">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <span className="text-[13px] font-bold uppercase tracking-wider text-blue-300 block mb-1">
                Target Industrial Applications
              </span>
              <p className="text-[14px] leading-[1.55] text-blue-200">
                {currentGroup.applications}
              </p>
            </div>
          </div>
        </div>

        {/* Support & Service Strip (4 clean lines) */}
        <div className="border-t border-blue-800/80 pt-12 mb-12">
          <span className="text-[13px] uppercase tracking-wider text-blue-300 mb-6 block font-bold">
            Calibration &amp; Commissioning Framework
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CALIBRATION_FRAMEWORK.map((item) => (
              <div
                key={item.title}
                className="p-4 bg-blue-950/50 rounded-lg border border-blue-800/70"
              >
                <span className="font-display text-[1.125rem] font-bold text-white block mb-1">
                  {item.title}
                </span>
                <p className="text-[14px] leading-[1.5] text-blue-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Instruments CTA */}
        <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
          <div>
            <h4 className="font-display text-[1.25rem] font-bold text-white">
              Require custom sensor integration or testing?
            </h4>
            <p className="text-[14px] text-blue-300">
              Our engineering desk provides line-item sensor comparisons within 24 operational
              hours.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectInquiry('Instruments')}
            className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-surface-white hover:bg-blue-50 text-neutral-900 text-[15px] font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer"
          >
            Enquire about instruments
          </button>
        </div>
      </div>
    </section>
  );
};
