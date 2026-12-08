import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_PARTNERS, type InterestDivision } from '../data/catalog';

interface BrandsSectionProps {
  onSelectInquiry: (division: InterestDivision, lineItemContext?: string) => void;
}

export const BrandsSection: React.FC<BrandsSectionProps> = ({ onSelectInquiry }) => {
  const [selectedBrandName, setSelectedBrandName] = useState<string>(BRAND_PARTNERS[0].name);
  const selectedBrand =
    BRAND_PARTNERS.find((b) => b.name === selectedBrandName) ?? BRAND_PARTNERS[0];

  return (
    <section id="brands" className="w-full bg-surface-white py-16 md:py-24">
      <div className="max-w-[1240px] mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-[13px] uppercase tracking-wider text-blue-600 mb-2 block font-bold">
            Principals &amp; Fabricators
          </span>
          <h2 className="font-display text-[2.25rem] md:text-[3rem] leading-[1.1] font-bold text-neutral-900 mb-3">
            Brands we work with
          </h2>
          <p className="text-[1.0625rem] leading-[1.65] text-neutral-600">
            Authorized distribution and OEM sourcing across global leaders in process metrology,
            analytical instrumentation, and pressure metallurgy.
          </p>
        </div>

        {/* Monochromatic Brand Ledger Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {BRAND_PARTNERS.map((brand) => {
            const isSelected = brand.name === selectedBrandName;
            return (
              <button
                key={brand.name}
                type="button"
                onClick={() => setSelectedBrandName(brand.name)}
                aria-pressed={isSelected}
                className={`p-6 transition-colors flex flex-col justify-center items-center rounded text-center cursor-pointer border ${
                  isSelected
                    ? 'bg-blue-50 border-blue-600'
                    : 'bg-surface-low border-transparent hover:bg-blue-50'
                }`}
              >
                <span className="font-display text-[1.1875rem] text-neutral-800 mb-1 font-bold tracking-tight">
                  {brand.name}
                </span>
                <span className="text-[12px] font-medium text-neutral-400 uppercase tracking-wide">
                  {brand.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Brand Supply Scope Panel */}
        <div className="mt-4 p-6 bg-surface-tint border border-neutral-200 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1 max-w-3xl">
            <div className="flex items-center gap-2 text-[13px] font-bold text-blue-600">
              <span>{selectedBrand.name}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedBrand.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedBrand.division} Division</span>
            </div>
            <p className="text-[15px] text-neutral-800 font-medium">{selectedBrand.scope}</p>
            <p className="text-[13px] text-neutral-600">{selectedBrand.leadNote}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              onSelectInquiry(
                selectedBrand.division,
                `Principal Brand: ${selectedBrand.name} (${selectedBrand.category})`
              )
            }
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <span>Enquire for {selectedBrand.name}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6 p-4 bg-neutral-100 rounded text-center text-[13px] text-neutral-600">
          All referenced manufacturer names and trademarks remain the property of their respective
          corporate holders. Supplied per approved procurement channel quotas.
        </div>
      </div>
    </section>
  );
};
