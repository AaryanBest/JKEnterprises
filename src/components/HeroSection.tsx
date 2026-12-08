import React, { useState } from 'react';
import { ArrowUpRight, Boxes, Gauge } from 'lucide-react';
import { STITCH_ASSETS } from '../data/catalog';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [tradingImgError, setTradingImgError] = useState(false);
  const [instrumentsImgError, setInstrumentsImgError] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <section id="hero" className="w-full bg-surface-white pt-6 md:pt-8 lg:pt-10 pb-16 md:pb-24 lg:pb-28">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Hero Text Content */}
          <div className="lg:col-span-6 flex flex-col justify-center pt-0 lg:pt-2">
            <p className="text-[13px] font-bold uppercase tracking-wider text-blue-600 mb-6">
              Technical Procurement &amp; Calibration
            </p>
            <h1 className="font-display text-[2.75rem] md:text-[4.25rem] leading-[1.04] tracking-[-0.02em] font-extrabold text-neutral-900 text-balance mb-6">
              Trading and instruments you can rely on.
            </h1>
            <p className="text-[1.25rem] leading-[1.6] text-neutral-600 mb-10 max-w-xl">
              JK Enterprises supplies certified industrial raw materials, mechanical spares, and
              ISO-traceable process instrumentation to manufacturing, energy, and process industries.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/trading"
                onClick={(e) => handleNav(e, 'trading')}
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-[15px] font-medium whitespace-nowrap shrink-0 transition-all shadow-[0_1px_2px_rgba(18,20,61,0.06)] hover:-translate-y-0.5"
              >
                Explore trading
              </a>
              <a
                href="/instruments"
                onClick={(e) => handleNav(e, 'instruments')}
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-transparent hover:bg-blue-50 text-neutral-800 text-[15px] font-medium whitespace-nowrap shrink-0 transition-all border border-neutral-200 hover:border-blue-600"
              >
                Explore instruments
              </a>
            </div>
          </div>

          {/* Asymmetric Dual Photo Panels */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 lg:pt-0">
            {/* Trading Panel (Baseline) */}
            <a
              href="/trading"
              onClick={(e) => handleNav(e, 'trading')}
              className="group relative flex flex-col h-[380px] sm:h-[440px] md:h-[520px] rounded-lg overflow-hidden bg-blue-950 shadow-sm transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
            >
              {!tradingImgError ? (
                <img
                  src={STITCH_ASSETS.tradingPhoto}
                  alt="Clean industrial warehouse and global logistics shipping facility, stacked modern cargo crates"
                  referrerPolicy="no-referrer"
                  onError={() => setTradingImgError(true)}
                  className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-950 to-neutral-900 flex items-center justify-center">
                  <Boxes className="w-16 h-16 text-blue-300/40" />
                </div>
              )}
              <div className="absolute inset-0 bg-blue-950/35 mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/35 to-transparent opacity-95" />
              <div className="relative mt-auto p-6 flex items-end justify-between text-white">
                <div>
                  <span className="text-[13px] font-bold tracking-wider uppercase text-blue-200 block mb-1 tabular-nums">
                    Division 01
                  </span>
                  <h2 className="font-display text-[1.25rem] font-bold text-white">
                    Trading Division
                  </h2>
                </div>
                <ArrowUpRight className="w-6 h-6 text-white shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </a>

            {/* Instruments Panel (Explicit 48px offset downward on desktop) */}
            <a
              href="/instruments"
              onClick={(e) => handleNav(e, 'instruments')}
              className="group relative flex flex-col h-[380px] sm:h-[440px] md:h-[520px] rounded-lg overflow-hidden bg-blue-950 shadow-sm lg:mt-12 transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
            >
              {!instrumentsImgError ? (
                <img
                  src={STITCH_ASSETS.instrumentsPhoto}
                  alt="Precision scientific measurement laboratory instruments, digital pressure calibrator and flow metering sensor equipment"
                  referrerPolicy="no-referrer"
                  onError={() => setInstrumentsImgError(true)}
                  className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-800 via-blue-950 to-neutral-900 flex items-center justify-center">
                  <Gauge className="w-16 h-16 text-blue-300/40" />
                </div>
              )}
              <div className="absolute inset-0 bg-blue-950/35 mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/35 to-transparent opacity-95" />
              <div className="relative mt-auto p-6 flex items-end justify-between text-white">
                <div>
                  <span className="text-[13px] font-bold tracking-wider uppercase text-blue-200 block mb-1 tabular-nums">
                    Division 02
                  </span>
                  <h2 className="font-display text-[1.25rem] font-bold text-white">
                    Instruments Division
                  </h2>
                </div>
                <ArrowUpRight className="w-6 h-6 text-white shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
