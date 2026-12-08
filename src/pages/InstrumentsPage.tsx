import React, { useState } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  INSTRUMENT_GROUPS,
  CALIBRATION_FRAMEWORK,
  CALIBRATION_SCHEDULE,
  BRAND_PARTNERS,
  type InterestDivision,
} from '../data/catalog';

interface InstrumentsPageProps {
  onNavigateRoute: (path: string, sectionId?: string) => void;
  onSelectInquiry: (division: InterestDivision, lineItemContext?: string) => void;
}

const METROLOGY_HIGHLIGHTS = [
  { metric: 'ISO/IEC 17025', label: 'Traceable Calibration Chain' },
  { metric: '±0.025% FS', label: 'Reference Pressure Class' },
  { metric: '24 Hours', label: 'Sensor Sizing & Comparison Desk' },
];

export const InstrumentsPage: React.FC<InstrumentsPageProps> = ({
  onNavigateRoute,
  onSelectInquiry,
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const currentGroup = INSTRUMENT_GROUPS[activeTab];
  const instrumentBrands = BRAND_PARTNERS.filter((b) => b.division === 'Instruments');

  const scrollToCalibration = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('calibration-schedule');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full">
      {/* Minimal Division Header */}
      <section className="w-full bg-surface-white pt-8 lg:pt-10 pb-14 border-b border-neutral-200">
        <div className="max-w-[1240px] mx-auto px-6">
          {/* Unboxed inline breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-neutral-600 mb-6">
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
            <span className="text-neutral-900 font-medium">Instruments</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="text-[13px] font-bold uppercase tracking-wider text-blue-600 mb-3 tabular-nums">
                Division 02 · Process Metrology &amp; Calibration
              </p>
              <h1 className="font-display text-[2.5rem] md:text-[3.5rem] leading-[1.06] tracking-[-0.02em] font-extrabold text-neutral-900 text-balance mb-5">
                Precision instruments &amp; traceable calibration.
              </h1>
              <p className="text-[1.125rem] leading-[1.65] text-neutral-600 max-w-2xl">
                Process transmitters, handheld pressure calibrators, Coriolis flowmeters, thermal
                RTD assemblies, and hazardous-area gas analyzers backed by ISO/IEC 17025 lab
                certification and field commissioning.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => onSelectInquiry('Instruments')}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Enquire about instruments
              </button>
              <a
                href="#calibration-schedule"
                onClick={scrollToCalibration}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-neutral-200 hover:border-blue-600 hover:bg-blue-50 text-neutral-800 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors"
              >
                Calibration lab
              </a>
            </div>
          </div>

          {/* Hairline Metrology Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-neutral-200">
            {METROLOGY_HIGHLIGHTS.map((item) => (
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

      {/* Dark Navy Technical Specification Workbench */}
      <section className="w-full bg-blue-900 text-white py-16 md:py-20">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-[13px] font-bold uppercase tracking-wider text-blue-300 block mb-1">
              Technical Specifications
            </span>
            <h2 className="font-display text-[2rem] leading-[1.18] font-bold text-white">
              Instrument catalog &amp; model tolerances
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Tab List */}
            <div
              className="lg:col-span-4 flex flex-col space-y-1"
              role="tablist"
              aria-label="Instrument disciplines"
            >
              {INSTRUMENT_GROUPS.map((group, index) => {
                const isActive = activeTab === index;
                return (
                  <button
                    key={group.groupCode}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`instruments-page-panel-${group.id}`}
                    onClick={() => setActiveTab(index)}
                    className={`w-full text-left p-4 rounded-lg font-display text-[1.0625rem] font-bold transition-all flex items-center justify-between gap-3 cursor-pointer ${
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

            {/* Right Specification Sheet + Model Series Matrix */}
            <div
              id={`instruments-page-panel-${currentGroup.id}`}
              role="tabpanel"
              className="lg:col-span-8 space-y-6"
            >
              <div className="bg-blue-950/70 p-6 md:p-8 rounded-lg border border-blue-800/70">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-blue-800 mb-4">
                  <div>
                    <div className="flex items-center gap-2 text-[13px] font-medium text-blue-300">
                      <span className="uppercase tracking-wider">{currentGroup.groupCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>{currentGroup.certification}</span>
                    </div>
                    <h3 className="font-display text-[1.375rem] font-bold text-white mt-1">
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
                    Request group datasheet
                  </button>
                </div>

                {/* Envelope Parameters */}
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
                  <span className="text-[12px] font-bold uppercase tracking-wider text-blue-300 block mb-1">
                    Target Industrial Applications
                  </span>
                  <p className="text-[14px] leading-[1.55] text-blue-200">
                    {currentGroup.applications}
                  </p>
                </div>
              </div>

              {/* Representative Model Matrix */}
              <div className="bg-blue-950/50 rounded-lg border border-blue-800/70 overflow-hidden">
                <div className="px-6 py-3.5 border-b border-blue-800/80 flex items-center justify-between">
                  <span className="text-[12px] font-bold uppercase tracking-wider text-blue-300">
                    Standard Model Series
                  </span>
                  <span className="text-[12px] text-blue-300 tabular-nums">
                    {currentGroup.models.length} Configurations
                  </span>
                </div>
                <div className="divide-y divide-blue-800/70">
                  {currentGroup.models.map((model) => (
                    <div
                      key={model.modelCode}
                      className="px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center hover:bg-blue-950/70 transition-colors"
                    >
                      <div className="md:col-span-5">
                        <span className="text-[12px] font-bold text-blue-300 block tabular-nums">
                          {model.modelCode}
                        </span>
                        <span className="text-[14px] font-medium text-white">{model.name}</span>
                      </div>
                      <div className="md:col-span-5 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-blue-200 tabular-nums">
                        <span>{model.range}</span>
                        <span aria-hidden="true" className="text-blue-500">
                          ·
                        </span>
                        <span>{model.accuracy}</span>
                        <span aria-hidden="true" className="text-blue-500">
                          ·
                        </span>
                        <span>{model.output}</span>
                      </div>
                      <div className="md:col-span-2 flex md:justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            onSelectInquiry('Instruments', `${model.modelCode} · ${model.name}`)
                          }
                          className="text-[13px] font-medium text-blue-200 hover:text-white underline underline-offset-4 whitespace-nowrap cursor-pointer"
                        >
                          Select model
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calibration Lab & Schedule */}
      <section id="calibration-schedule" className="w-full bg-surface-tint py-16 md:py-20">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-[13px] font-bold uppercase tracking-wider text-blue-600 block mb-1">
              Calibration &amp; Commissioning
            </span>
            <h2 className="font-display text-[2rem] leading-[1.18] font-bold text-neutral-900 mb-3">
              Traceable laboratory support
            </h2>
            <p className="text-[1rem] leading-[1.6] text-neutral-600">
              Every instrument supplied through JK Enterprises is eligible for pre-dispatch
              calibration certification and scheduled periodic recalibration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {CALIBRATION_FRAMEWORK.map((item) => (
              <div
                key={item.title}
                className="p-6 bg-surface-white rounded-lg border border-neutral-200"
              >
                <h3 className="font-display text-[1.0625rem] font-bold text-neutral-900 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.55] text-neutral-600">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Calibration Interval Ledger */}
          <div className="bg-surface-white rounded-lg border border-neutral-200 overflow-hidden">
            <div className="hidden md:grid grid-cols-12 py-3 px-5 text-[12px] font-bold text-neutral-400 uppercase tracking-wider bg-surface-low border-b border-neutral-200">
              <div className="col-span-4">Measurement Discipline</div>
              <div className="col-span-4">Reference Standard</div>
              <div className="col-span-2">Interval</div>
              <div className="col-span-2 text-right">Lab Turnaround</div>
            </div>
            <div className="divide-y divide-neutral-200">
              {CALIBRATION_SCHEDULE.map((row) => (
                <div
                  key={row.discipline}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 py-4 px-5 text-[14px] items-center"
                >
                  <div className="md:col-span-4 font-medium text-neutral-900">
                    {row.discipline}
                  </div>
                  <div className="md:col-span-4 text-neutral-600">{row.referenceStandard}</div>
                  <div className="md:col-span-2 text-neutral-800 font-medium tabular-nums">
                    {row.recommendedInterval}
                  </div>
                  <div className="md:col-span-2 md:text-right text-neutral-600 tabular-nums">
                    {row.labTurnaround}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Instrumentation Principals & Closing Band */}
      <section className="w-full bg-surface-white py-14 border-t border-neutral-200">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[13px] font-bold uppercase tracking-wider text-blue-600 block mb-1">
                Authorized Principals
              </span>
              <h2 className="font-display text-[1.75rem] font-bold text-neutral-900">
                Supported instrumentation manufacturers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateRoute('/trading')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap cursor-pointer"
            >
              <span>View Trading Division</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {instrumentBrands.map((brand) => (
              <button
                key={brand.name}
                type="button"
                onClick={() =>
                  onSelectInquiry(
                    'Instruments',
                    `Principal Brand: ${brand.name} (${brand.category})`
                  )
                }
                className="p-5 bg-surface-low hover:bg-blue-50 border border-transparent hover:border-blue-600 rounded-lg text-left transition-colors cursor-pointer"
              >
                <span className="font-display text-[1.125rem] font-bold text-neutral-900 block">
                  {brand.name}
                </span>
                <span className="text-[12px] text-neutral-500 uppercase tracking-wide block mt-0.5">
                  {brand.category}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
