import React from 'react';
import { Check } from 'lucide-react';
import { OPERATING_STANDARDS, VERIFIED_REGISTRATIONS } from '../data/catalog';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="w-full bg-surface-tint py-16 md:py-24">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Story Column */}
          <div className="lg:col-span-6 flex flex-col justify-start">
            <span className="text-[13px] uppercase tracking-wider text-blue-600 mb-2 block font-bold">
              Organizational Charter
            </span>
            <h2 className="font-display text-[2.25rem] md:text-[3rem] leading-[1.1] font-bold text-neutral-900 mb-6">
              About us
            </h2>
            <div className="space-y-4 text-[1.0625rem] leading-[1.65] text-neutral-600">
              <p>
                JK Enterprises was founded to eliminate supply chain volatility and precision
                measurement discrepancies in heavy industry. Operating from central warehouse and
                logistics facilities, we provide strict catalog governance, maintaining traceable
                provenance across every valve, sensor, and specialty chemical batch.
              </p>
              <p>
                Our dual division structure pairs commercial scale with laboratory-grade
                accountability. We maintain deep engineering bench strength to ensure enterprise
                procurement officers receive verified mill test reports, absolute specification
                compliance, and uncompromised fulfillment schedules.
              </p>
            </div>
          </div>

          {/* Principles Ledger & Credentials */}
          <div className="lg:col-span-6 flex flex-col justify-between pt-4 lg:pt-0">
            {/* What We Stand For: Ledger rows */}
            <div className="mb-8">
              <span className="text-[13px] uppercase tracking-wider text-neutral-400 mb-4 block font-bold">
                Operating Standards
              </span>
              <div className="divide-y divide-neutral-200 border-b border-neutral-200">
                {OPERATING_STANDARDS.map((item) => (
                  <div
                    key={item.title}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                  >
                    <span className="font-display text-[1.125rem] font-bold text-neutral-900 sm:w-48 shrink-0">
                      {item.title}
                    </span>
                    <span className="text-[14px] leading-[1.5] text-neutral-600 flex-1">
                      {item.description}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Credentials & Certifications */}
            <div className="p-6 bg-surface-white rounded-lg shadow-sm border border-neutral-200/70">
              <span className="text-[13px] uppercase tracking-wider text-blue-600 mb-3 block font-bold">
                Verified Registrations
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[14px] font-medium text-neutral-800">
                {VERIFIED_REGISTRATIONS.map((credential) => (
                  <div key={credential} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-status-success shrink-0" />
                    <span>{credential}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
