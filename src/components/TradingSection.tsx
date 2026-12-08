import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  FileText,
  Truck,
  Check,
} from 'lucide-react';
import {
  TRADING_CATEGORIES,
  TRADING_PROTOCOL_STEPS,
  type InterestDivision,
} from '../data/catalog';

interface TradingSectionProps {
  onSelectInquiry: (division: InterestDivision, lineItemContext?: string) => void;
  onOpenFullPage?: () => void;
}

export const TradingSection: React.FC<TradingSectionProps> = ({
  onSelectInquiry,
  onOpenFullPage,
}) => {
  const [expandedCode, setExpandedCode] = useState<string | null>(null);

  const toggleDetails = (code: string) => {
    setExpandedCode((prev) => (prev === code ? null : code));
  };

  return (
    <section id="trading" className="w-full bg-surface-white py-16 md:py-24">
      <div className="max-w-[1240px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <span className="text-[13px] uppercase tracking-wider text-blue-600 mb-2 block font-bold tabular-nums">
              Division 01
            </span>
            <h2 className="font-display text-[2.25rem] md:text-[3rem] leading-[1.1] font-bold text-neutral-900 mb-4">
              Trading
            </h2>
            <p className="text-[1.25rem] leading-[1.6] text-neutral-600">
              Direct-from-manufacturer sourcing and structured supply chain logistics for industrial
              raw materials, heavy mechanical spares, electrical switchgear, and ASME/DIN piping
              assemblies.
            </p>
          </div>
          {onOpenFullPage && (
            <a
              href="/trading"
              onClick={(e) => {
                e.preventDefault();
                onOpenFullPage();
              }}
              className="inline-flex items-center gap-1.5 text-[15px] font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap shrink-0 group"
            >
              <span>View Trading page</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          )}
        </div>

        {/* Structured Ledger Layout (Continuous Rows) */}
        <div className="mb-16">
          <div className="hidden md:grid grid-cols-12 py-2.5 px-4 text-[13px] font-bold text-neutral-400 uppercase tracking-wider bg-surface-low rounded-t">
            <div className="col-span-2">Specification Code</div>
            <div className="col-span-4">Category Nomenclature</div>
            <div className="col-span-5">Summary &amp; Regulated Items</div>
            <div className="col-span-1 text-right">Inquiry</div>
          </div>

          <div className="divide-y divide-neutral-200 border-b border-neutral-200">
            {TRADING_CATEGORIES.map((item) => {
              const isExpanded = expandedCode === item.code;
              return (
                <div key={item.code} className="bg-surface-white">
                  <div className="group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 py-6 px-4 hover:bg-blue-50 transition-colors items-center">
                    <div className="md:col-span-2 text-[13px] font-bold text-neutral-400 tabular-nums">
                      {item.code}
                    </div>
                    <div className="md:col-span-4">
                      <span className="font-display text-[1.1875rem] font-bold text-neutral-900 group-hover:text-blue-600 transition-colors block">
                        {item.title}
                      </span>
                      <span className="text-[13px] font-medium text-neutral-400 block md:hidden mt-0.5">
                        {item.subtitle}
                      </span>
                    </div>
                    <div className="md:col-span-5 text-[14px] leading-[1.5] text-neutral-600">
                      {item.summary}
                    </div>
                    <div className="md:col-span-1 flex md:justify-end pt-2 md:pt-0">
                      <button
                        type="button"
                        onClick={() => toggleDetails(item.code)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 text-[15px] font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer transition-transform group-hover:translate-x-0.5 focus-visible:outline-2 focus-visible:outline-blue-600 rounded px-1 py-1"
                      >
                        <span>{isExpanded ? 'Close' : 'Details'}</span>
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Technical Dossier Panel */}
                  {isExpanded && (
                    <div className="px-4 pb-6 pt-2 bg-surface-tint border-t border-neutral-200/70">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 bg-surface-white rounded-lg border border-neutral-200">
                        <div className="lg:col-span-4 space-y-3">
                          <div>
                            <span className="text-[12px] font-bold uppercase tracking-wider text-neutral-400 block">
                              Compliance Standards
                            </span>
                            <span className="text-[14px] font-medium text-neutral-900">
                              {item.standards}
                            </span>
                          </div>
                          <div>
                            <span className="text-[12px] font-bold uppercase tracking-wider text-neutral-400 block">
                              Standard Lead Window
                            </span>
                            <span className="text-[14px] font-medium text-neutral-900 tabular-nums">
                              {item.leadTime}
                            </span>
                          </div>
                          <div>
                            <span className="text-[12px] font-bold uppercase tracking-wider text-neutral-400 block">
                              Supported Incoterms
                            </span>
                            <span className="text-[14px] font-medium text-neutral-900">
                              {item.incoterms}
                            </span>
                          </div>
                        </div>

                        <div className="lg:col-span-5">
                          <span className="text-[12px] font-bold uppercase tracking-wider text-neutral-400 block mb-2">
                            Dispatch &amp; Lot Deliverables
                          </span>
                          <ul className="space-y-2">
                            {item.deliverables.map((deliv) => (
                              <li
                                key={deliv}
                                className="flex items-start gap-2 text-[14px] text-neutral-700"
                              >
                                <Check className="w-4 h-4 text-status-success shrink-0 mt-0.5" />
                                <span>{deliv}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="lg:col-span-3 flex flex-col justify-between items-start lg:items-end gap-4">
                          <span className="text-[13px] text-neutral-600 lg:text-right">
                            Attach this specification code directly to a formal procurement RFP.
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onSelectInquiry('Trading', `${item.code} · ${item.title}`)
                            }
                            className="w-full lg:w-auto inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                          >
                            Add to RFQ
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* How Trading Works & Why Trade Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-neutral-200">
          {/* Technical Sequence */}
          <div className="lg:col-span-7">
            <span className="text-[13px] font-bold uppercase tracking-wider text-neutral-400 mb-2 block">
              Procurement Protocol
            </span>
            <h3 className="font-display text-[2rem] leading-[1.18] font-bold text-neutral-900 mb-6">
              How trading works
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TRADING_PROTOCOL_STEPS.map((protocol) => (
                <div key={protocol.step} className="p-6 bg-surface-low rounded">
                  <span className="font-display text-[1.25rem] font-bold text-blue-600 block mb-1 tabular-nums">
                    {protocol.step}
                  </span>
                  <h4 className="font-display text-[1.25rem] font-bold text-neutral-900 mb-1">
                    {protocol.title}
                  </h4>
                  <p className="text-[14px] leading-[1.5] text-neutral-600">
                    {protocol.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Why Trade With Us */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-[13px] font-bold uppercase tracking-wider text-neutral-400 mb-2 block">
                Integrity Benchmarks
              </span>
              <h3 className="font-display text-[2rem] leading-[1.18] font-bold text-neutral-900 mb-6">
                Why trade with us
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-display text-[1.125rem] font-bold text-neutral-900">
                      Direct manufacturer sourcing
                    </h4>
                    <p className="text-[14px] leading-[1.5] text-neutral-600">
                      Zero intermediary dilution. Sourced exclusively from ISO-compliant mills and
                      certified fabricators.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-display text-[1.125rem] font-bold text-neutral-900">
                      Rigorous compliance documentation
                    </h4>
                    <p className="text-[14px] leading-[1.5] text-neutral-600">
                      Complete EN 10204 Type 3.1 inspection certificates, chemical batch analyses,
                      and customs files provided.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-display text-[1.125rem] font-bold text-neutral-900">
                      Guaranteed shipment integrity
                    </h4>
                    <p className="text-[14px] leading-[1.5] text-neutral-600">
                      Full transit insurance, palletized weatherproofing, and strict traceability
                      from dock to facility receiver.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Closing CTA with Sharp Red Accent */}
            <div className="pt-8 mt-6">
              <button
                type="button"
                onClick={() => onSelectInquiry('Trading')}
                className="inline-flex items-center justify-center w-full py-3.5 px-8 rounded-lg bg-red-600 hover:bg-red-700 active:bg-[#a01822] text-white text-[15px] font-medium whitespace-nowrap transition-all shadow-[0_1px_2px_rgba(196,30,42,0.15)] cursor-pointer"
              >
                Request a quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
