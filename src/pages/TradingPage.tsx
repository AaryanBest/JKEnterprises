import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Check,
  Search,
  ShieldCheck,
  FileText,
  Truck,
} from 'lucide-react';
import {
  TRADING_CATEGORIES,
  TRADING_PROTOCOL_STEPS,
  type InterestDivision,
  type TradingFilterGroup,
} from '../data/catalog';

interface TradingPageProps {
  onNavigateRoute: (path: string, sectionId?: string) => void;
  onSelectInquiry: (division: InterestDivision, lineItemContext?: string) => void;
}

const FILTER_GROUPS: TradingFilterGroup[] = [
  'All',
  'Raw Materials',
  'Mechanical',
  'Electrical',
  'Piping',
];

const TRADING_HIGHLIGHTS = [
  { metric: 'EN 10204 3.1', label: 'Mill Certificate Traceability' },
  { metric: '5–28 Days', label: 'Verified Dispatch Window' },
  { metric: 'EXW · FOB · CIF · DDP', label: 'Incoterms 2020 Coverage' },
];

export const TradingPage: React.FC<TradingPageProps> = ({
  onNavigateRoute,
  onSelectInquiry,
}) => {
  const [selectedGroup, setSelectedGroup] = useState<TradingFilterGroup>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCode, setExpandedCode] = useState<string | null>(TRADING_CATEGORIES[0].code);

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return TRADING_CATEGORIES.filter((item) => {
      const matchesGroup = selectedGroup === 'All' || item.group === selectedGroup;
      if (!matchesGroup) return false;
      if (!query) return true;
      return (
        item.code.toLowerCase().includes(query) ||
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.standards.toLowerCase().includes(query) ||
        item.typicalSpecs.some((spec) => spec.toLowerCase().includes(query))
      );
    });
  }, [selectedGroup, searchQuery]);

  const toggleCode = (code: string) => {
    setExpandedCode((prev) => (prev === code ? null : code));
  };

  const scrollToProtocol = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('trading-protocol');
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
            <span className="text-neutral-900 font-medium">Trading</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="text-[13px] font-bold uppercase tracking-wider text-blue-600 mb-3 tabular-nums">
                Division 01 · Industrial Supply Chain
              </p>
              <h1 className="font-display text-[2.5rem] md:text-[3.5rem] leading-[1.06] tracking-[-0.02em] font-extrabold text-neutral-900 text-balance mb-5">
                Industrial trading &amp; verified global sourcing.
              </h1>
              <p className="text-[1.125rem] leading-[1.65] text-neutral-600 max-w-2xl">
                Direct manufacturer procurement across specialty chemicals, severe-service
                mechanical spares, medium-voltage electrical assemblies, and pressure-rated
                metallurgy—supplied with traceable mill documentation.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => onSelectInquiry('Trading')}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Request a quote
              </button>
              <a
                href="#trading-protocol"
                onClick={scrollToProtocol}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-neutral-200 hover:border-blue-600 hover:bg-blue-50 text-neutral-800 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors"
              >
                Procurement protocol
              </a>
            </div>
          </div>

          {/* Hairline Operational Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-neutral-200">
            {TRADING_HIGHLIGHTS.map((item) => (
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

      {/* Interactive Specification Catalog */}
      <section className="w-full bg-surface-tint py-16 md:py-20">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-[13px] font-bold uppercase tracking-wider text-blue-600 block mb-1">
                Supply Ledger
              </span>
              <h2 className="font-display text-[2rem] leading-[1.18] font-bold text-neutral-900">
                Regulated product categories
              </h2>
            </div>

            {/* Filter Controls & Search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-surface-white rounded-lg border border-neutral-200"
                role="group"
                aria-label="Filter trading categories"
              >
                {FILTER_GROUPS.map((group) => {
                  const isActive = selectedGroup === group;
                  return (
                    <button
                      key={group}
                      type="button"
                      onClick={() => setSelectedGroup(group)}
                      aria-pressed={isActive}
                      className={`px-3 py-1.5 rounded text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
                      }`}
                    >
                      {group}
                    </button>
                  );
                })}
              </div>

              <div className="relative min-w-[220px]">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code or grade..."
                  aria-label="Search trading specifications"
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-surface-white border border-neutral-200 focus:border-blue-600 focus:outline-none text-[14px] text-neutral-900"
                />
              </div>
            </div>
          </div>

          {/* Continuous Ledger Rows */}
          <div className="bg-surface-white rounded-lg border border-neutral-200 overflow-hidden">
            <div className="hidden md:grid grid-cols-12 py-3 px-5 text-[12px] font-bold text-neutral-400 uppercase tracking-wider bg-surface-low border-b border-neutral-200">
              <div className="col-span-2">Spec Code</div>
              <div className="col-span-4">Category Nomenclature</div>
              <div className="col-span-4">Scope &amp; Standards</div>
              <div className="col-span-2 text-right">Specification</div>
            </div>

            {filteredCategories.length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-[15px] text-neutral-600 mb-3">
                  No trading categories match &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGroup('All');
                    setSearchQuery('');
                  }}
                  className="text-[14px] font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="divide-y divide-neutral-200">
                {filteredCategories.map((item) => {
                  const isExpanded = expandedCode === item.code;
                  return (
                    <div key={item.code}>
                      <div className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 py-6 px-5 hover:bg-blue-50/70 transition-colors items-center">
                        <div className="md:col-span-2 text-[13px] font-bold text-neutral-400 tabular-nums">
                          {item.code}
                        </div>
                        <div className="md:col-span-4">
                          <h3 className="font-display text-[1.125rem] font-bold text-neutral-900 group-hover:text-blue-600 transition-colors">
                            {item.title}
                          </h3>
                          <span className="text-[13px] text-neutral-500">{item.subtitle}</span>
                        </div>
                        <div className="md:col-span-4">
                          <p className="text-[14px] text-neutral-600 leading-[1.5]">
                            {item.summary}
                          </p>
                          <p className="text-[12px] font-medium text-neutral-400 mt-1">
                            {item.standards}
                          </p>
                        </div>
                        <div className="md:col-span-2 flex md:justify-end">
                          <button
                            type="button"
                            onClick={() => toggleCode(item.code)}
                            aria-expanded={isExpanded}
                            className="inline-flex items-center gap-1 text-[14px] font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer py-1"
                          >
                            <span>{isExpanded ? 'Hide dossier' : 'View dossier'}</span>
                            {isExpanded ? (
                              <ChevronDown className="w-4 h-4" />
                            ) : (
                              <ChevronRight className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="px-5 pb-6 pt-1 bg-surface-tint border-t border-neutral-200/70">
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5">
                            <div className="lg:col-span-5">
                              <span className="text-[12px] font-bold uppercase tracking-wider text-neutral-400 block mb-2.5">
                                Typical Stocked &amp; Sourced Line Items
                              </span>
                              <ul className="space-y-2 text-[14px] text-neutral-800">
                                {item.typicalSpecs.map((spec) => (
                                  <li key={spec} className="flex items-start gap-2">
                                    <span
                                      aria-hidden="true"
                                      className="text-blue-600 font-bold leading-5"
                                    >
                                      ·
                                    </span>
                                    <span>{spec}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="lg:col-span-4">
                              <span className="text-[12px] font-bold uppercase tracking-wider text-neutral-400 block mb-2.5">
                                Mandatory Compliance Deliverables
                              </span>
                              <ul className="space-y-2 text-[14px] text-neutral-700">
                                {item.deliverables.map((deliv) => (
                                  <li key={deliv} className="flex items-start gap-2">
                                    <Check className="w-4 h-4 text-status-success shrink-0 mt-0.5" />
                                    <span>{deliv}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="lg:col-span-3 flex flex-col justify-between gap-4 border-t lg:border-t-0 lg:border-l border-neutral-200 pt-4 lg:pt-0 lg:pl-6">
                              <div className="space-y-2.5 text-[13px]">
                                <div>
                                  <span className="text-neutral-400 uppercase font-bold block text-[11px] tracking-wider">
                                    Lead Time
                                  </span>
                                  <span className="text-neutral-900 font-medium tabular-nums">
                                    {item.leadTime}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-neutral-400 uppercase font-bold block text-[11px] tracking-wider">
                                    Incoterms
                                  </span>
                                  <span className="text-neutral-900 font-medium">
                                    {item.incoterms}
                                  </span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  onSelectInquiry('Trading', `${item.code} · ${item.title}`)
                                }
                                className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[14px] font-medium whitespace-nowrap transition-colors cursor-pointer"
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
            )}
          </div>
        </div>
      </section>

      {/* Procurement Protocol & Benchmarks */}
      <section id="trading-protocol" className="w-full bg-surface-white py-16 md:py-20">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <span className="text-[13px] font-bold uppercase tracking-wider text-neutral-400 mb-2 block">
                Procurement Protocol
              </span>
              <h2 className="font-display text-[2rem] leading-[1.18] font-bold text-neutral-900 mb-6">
                Four-stage fulfillment sequence
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TRADING_PROTOCOL_STEPS.map((protocol) => (
                  <div
                    key={protocol.step}
                    className="p-6 bg-surface-low rounded-lg border border-neutral-200/60"
                  >
                    <span className="font-display text-[1.25rem] font-bold text-blue-600 block mb-1 tabular-nums">
                      {protocol.step}
                    </span>
                    <h3 className="font-display text-[1.125rem] font-bold text-neutral-900 mb-1.5">
                      {protocol.title}
                    </h3>
                    <p className="text-[14px] leading-[1.55] text-neutral-600">
                      {protocol.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="text-[13px] font-bold uppercase tracking-wider text-neutral-400 mb-2 block">
                  Quality Assurance
                </span>
                <h2 className="font-display text-[2rem] leading-[1.18] font-bold text-neutral-900 mb-6">
                  Trade governance
                </h2>
                <div className="divide-y divide-neutral-200 border-y border-neutral-200">
                  <div className="py-4 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-[1rem] font-bold text-neutral-900">
                        Direct mill &amp; OEM provenance
                      </h3>
                      <p className="text-[14px] text-neutral-600">
                        Zero broker dilution—every batch verified at primary dispatch points.
                      </p>
                    </div>
                  </div>
                  <div className="py-4 flex items-start gap-3">
                    <FileText className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-[1rem] font-bold text-neutral-900">
                        Audit-ready documentation
                      </h3>
                      <p className="text-[14px] text-neutral-600">
                        EN 10204 3.1 MTCs, chemical CoAs, and HS-classified customs files included.
                      </p>
                    </div>
                  </div>
                  <div className="py-4 flex items-start gap-3">
                    <Truck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-[1rem] font-bold text-neutral-900">
                        Protected site logistics
                      </h3>
                      <p className="text-[14px] text-neutral-600">
                        Export crating, VCI corrosion barriers, and insured multi-modal freight.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Closing Band */}
      <section className="w-full bg-blue-900 text-white py-14">
        <div className="max-w-[1240px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-[13px] font-bold uppercase tracking-wider text-blue-300 block mb-1">
              Technical Desk · 24h Turnaround
            </span>
            <h2 className="font-display text-[1.75rem] font-bold text-white">
              Submit a bill of materials or sourcing tender.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectInquiry('Trading')}
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-surface-white hover:bg-blue-50 text-neutral-900 text-[15px] font-medium whitespace-nowrap transition-colors cursor-pointer"
            >
              Submit Trading RFP
            </button>
            <button
              type="button"
              onClick={() => onNavigateRoute('/instruments')}
              className="inline-flex items-center gap-1.5 text-[15px] font-medium text-blue-200 hover:text-white whitespace-nowrap transition-colors cursor-pointer"
            >
              <span>Explore Instruments</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
