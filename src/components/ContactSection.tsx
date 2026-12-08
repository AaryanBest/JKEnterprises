import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Clock } from 'lucide-react';
import type { InterestDivision } from '../data/catalog';

interface ContactSectionProps {
  selectedInterest: InterestDivision;
  onInterestChange: (division: InterestDivision) => void;
  attachedContext: string | null;
  onClearContext: () => void;
}

interface SubmittedRfpRecord {
  referenceId: string;
  companyName: string;
  interest: InterestDivision;
  context: string | null;
  submittedAt: string;
}

const STORAGE_KEY = 'jk_enterprises_rfp_log';
const VALID_INTERESTS: ReadonlySet<string> = new Set(['Trading', 'Instruments', 'Other']);

function parseStoredRecords(raw: string): SubmittedRfpRecord[] {
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) return [];
  return parsed
    .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
    .map((item): SubmittedRfpRecord | null => {
      const referenceId = typeof item.referenceId === 'string' ? item.referenceId.slice(0, 32) : '';
      const companyName = typeof item.companyName === 'string' ? item.companyName.slice(0, 120) : '';
      const interest =
        typeof item.interest === 'string' && VALID_INTERESTS.has(item.interest)
          ? (item.interest as InterestDivision)
          : null;
      const context = typeof item.context === 'string' ? item.context.slice(0, 160) : null;
      const submittedAt = typeof item.submittedAt === 'string' ? item.submittedAt.slice(0, 24) : '';
      if (!referenceId || !companyName || !interest || !submittedAt) return null;
      return { referenceId, companyName, interest, context, submittedAt };
    })
    .filter((record): record is SubmittedRfpRecord => record !== null)
    .slice(0, 3);
}

const INTEREST_OPTIONS: { value: InterestDivision; label: string }[] = [
  { value: 'Trading', label: 'Trading' },
  { value: 'Instruments', label: 'Instruments' },
  { value: 'Other', label: 'Both / Other' },
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedInterest,
  onInterestChange,
  attachedContext,
  onClearContext,
}) => {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [projectMessage, setProjectMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastSubmission, setLastSubmission] = useState<SubmittedRfpRecord | null>(null);
  const [recentSubmissions, setRecentSubmissions] = useState<SubmittedRfpRecord[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setRecentSubmissions(parseStoredRecords(saved));
      }
    } catch {
      // Ignore storage read errors in restricted environments
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    const trimmedCompany = companyName.trim();
    const trimmedEmail = workEmail.trim();
    const trimmedPhone = phoneNumber.trim();

    if (!trimmedName || !trimmedCompany || !trimmedEmail) {
      setErrorMessage('Please complete all required fields marked with *.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail) || trimmedEmail.length > 254) {
      setErrorMessage('Please enter a valid corporate email address.');
      return;
    }

    if (trimmedPhone && !/^[+\d\s().-]{7,25}$/.test(trimmedPhone)) {
      setErrorMessage('Please enter a valid phone number.');
      return;
    }

    const randomBuffer = new Uint32Array(1);
    let randomNum = 1000;
    if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
      window.crypto.getRandomValues(randomBuffer);
      randomNum = 1000 + (randomBuffer[0] % 9000);
    } else {
      randomNum = Math.floor(1000 + Math.random() * 9000);
    }

    const referenceId = `JKE-RFP-2026-${randomNum}`;
    const record: SubmittedRfpRecord = {
      referenceId,
      companyName: trimmedCompany.slice(0, 120),
      interest: selectedInterest,
      context: attachedContext ? attachedContext.slice(0, 160) : null,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedLog = [record, ...recentSubmissions].slice(0, 3);
    setRecentSubmissions(updatedLog);
    setLastSubmission(record);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLog));
    } catch {
      // Ignore storage write errors
    }

    setFullName('');
    setCompanyName('');
    setWorkEmail('');
    setPhoneNumber('');
    setProjectMessage('');
    onClearContext();
  };

  return (
    <section id="contact" className="w-full bg-blue-900 text-white py-16 md:py-24">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Inquiry Information */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <span className="text-[13px] uppercase tracking-wider text-blue-300 mb-2 block font-bold">
              Technical Desk
            </span>
            <h2 className="font-display text-[2.25rem] md:text-[3rem] leading-[1.1] font-bold text-white mb-6">
              Direct inquiry &amp; RFP submission
            </h2>
            <p className="text-[1.0625rem] leading-[1.65] text-blue-200 mb-10">
              Submit line items, equipment requisitions, or custom calibration tenders. All
              submissions are directed to dedicated division project leads.
            </p>

            <div className="space-y-6 border-t border-blue-800 pt-6">
              <div>
                <span className="text-[13px] font-bold text-blue-400 uppercase block mb-1">
                  Corporate Facility Address
                </span>
                <p className="text-[1rem] leading-[1.6] text-white">
                  Plot 42, Engineering Complex, Sector 4
                  <br />
                  Industrial Logistics Corridor, Zone 4
                </p>
              </div>
              <div>
                <span className="text-[13px] font-bold text-blue-400 uppercase block mb-1">
                  Direct Operational Lines
                </span>
                <p className="text-[1rem] leading-[1.6] text-white tabular-nums">
                  Phone: +1 (800) 555-0199
                  <br />
                  WhatsApp Desk: +1 (555) 014-8820
                </p>
              </div>
              <div>
                <span className="text-[13px] font-bold text-blue-400 uppercase block mb-1">
                  Electronic Mail
                </span>
                <p className="text-[1rem] leading-[1.6] text-white">
                  procurement@jkenterprises.com
                  <br />
                  instruments@jkenterprises.com
                </p>
              </div>
              <div className="p-4 bg-blue-950/80 rounded-lg border border-status-success/40">
                <span className="text-[13px] text-status-success uppercase block mb-0.5 font-bold">
                  Response Guarantee
                </span>
                <p className="text-[14px] text-blue-200">
                  Official quotes and technical datasheets returned within 24 business hours.
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 bg-surface-white text-neutral-900 p-6 md:p-10 rounded-lg shadow-sm">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {attachedContext && (
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded bg-blue-50 border border-blue-200 text-[13px] text-blue-900">
                  <span>
                    <strong className="font-semibold">Attached specification:</strong>{' '}
                    {attachedContext}
                  </span>
                  <button
                    type="button"
                    onClick={onClearContext}
                    aria-label="Remove attached specification"
                    className="p-1 rounded hover:bg-blue-100 text-blue-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="full-name"
                    className="block text-[14px] font-medium text-neutral-800 mb-1"
                  >
                    Full name *
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    required
                    maxLength={100}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. David Vance"
                    className="w-full px-4 py-2.5 rounded bg-neutral-100 border border-neutral-200 focus:bg-surface-white focus:border-blue-600 focus:outline-none text-[15px] text-neutral-900 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="company-name"
                    className="block text-[14px] font-medium text-neutral-800 mb-1"
                  >
                    Company name *
                  </label>
                  <input
                    id="company-name"
                    type="text"
                    required
                    maxLength={120}
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Apex Refining Ltd"
                    className="w-full px-4 py-2.5 rounded bg-neutral-100 border border-neutral-200 focus:bg-surface-white focus:border-blue-600 focus:outline-none text-[15px] text-neutral-900 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="work-email"
                    className="block text-[14px] font-medium text-neutral-800 mb-1"
                  >
                    Work email *
                  </label>
                  <input
                    id="work-email"
                    type="email"
                    required
                    maxLength={254}
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    placeholder="d.vance@apexrefining.com"
                    className="w-full px-4 py-2.5 rounded bg-neutral-100 border border-neutral-200 focus:bg-surface-white focus:border-blue-600 focus:outline-none text-[15px] text-neutral-900 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone-number"
                    className="block text-[14px] font-medium text-neutral-800 mb-1"
                  >
                    Phone number
                  </label>
                  <input
                    id="phone-number"
                    type="tel"
                    maxLength={25}
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+1 (555) 019-2834"
                    className="w-full px-4 py-2.5 rounded bg-neutral-100 border border-neutral-200 focus:bg-surface-white focus:border-blue-600 focus:outline-none text-[15px] text-neutral-900 transition-colors"
                  />
                </div>
              </div>

              {/* Segmented Division Selector */}
              <div>
                <span className="block text-[14px] font-medium text-neutral-800 mb-1.5">
                  I am interested in *
                </span>
                <div className="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label="Division">
                  {INTEREST_OPTIONS.map((option) => {
                    const isActive = selectedInterest === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        onClick={() => onInterestChange(option.value)}
                        className={`px-3 py-2.5 rounded text-[14px] font-medium text-center whitespace-nowrap transition-all border cursor-pointer ${
                          isActive
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-neutral-100 border-neutral-200 text-neutral-800 hover:bg-blue-50'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="project-message"
                  className="block text-[14px] font-medium text-neutral-800 mb-1"
                >
                  Project requirements / Line items
                </label>
                <textarea
                  id="project-message"
                  rows={4}
                  maxLength={2000}
                  value={projectMessage}
                  onChange={(e) => setProjectMessage(e.target.value)}
                  placeholder="Detail part numbers, nominal pressures, metallurgical grades, or requested delivery timeline..."
                  className="w-full px-4 py-2.5 rounded bg-neutral-100 border border-neutral-200 focus:bg-surface-white focus:border-blue-600 focus:outline-none text-[15px] text-neutral-900 transition-colors"
                />
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="p-3 rounded bg-[#ffdad6] text-[#93000a] text-[14px] font-medium"
                >
                  {errorMessage}
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full py-3.5 px-8 rounded-lg bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-[15px] font-medium whitespace-nowrap transition-all shadow-[0_1px_2px_rgba(18,20,61,0.06)] hover:-translate-y-0.5 cursor-pointer"
                >
                  Send enquiry
                </button>
              </div>

              {lastSubmission && (
                <div
                  role="status"
                  className="p-4 bg-blue-50 border border-blue-200 text-blue-900 rounded text-[14px] flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-status-success shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">
                      Enquiry registered — Reference{' '}
                      <span className="tabular-nums">{lastSubmission.referenceId}</span>
                    </p>
                    <p className="text-[13px] text-blue-800 mt-0.5">
                      Dispatched to the {lastSubmission.interest} project lead for{' '}
                      {lastSubmission.companyName}. Quotes returned within 24 business hours.
                    </p>
                  </div>
                </div>
              )}
            </form>

            {recentSubmissions.length > 0 && (
              <div className="mt-6 pt-5 border-t border-neutral-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] font-bold uppercase tracking-wider text-neutral-400">
                    Recent Enquiries Logged
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setRecentSubmissions([]);
                      setLastSubmission(null);
                      try {
                        localStorage.removeItem(STORAGE_KEY);
                      } catch {
                        // Ignore
                      }
                    }}
                    className="text-[12px] font-medium text-neutral-500 hover:text-neutral-900 cursor-pointer"
                  >
                    Clear log
                  </button>
                </div>
                <div className="space-y-2">
                  {recentSubmissions.map((entry) => (
                    <div
                      key={entry.referenceId}
                      className="flex flex-wrap items-center justify-between gap-2 text-[13px] py-1.5 px-3 rounded bg-surface-low text-neutral-700"
                    >
                      <span className="font-semibold text-neutral-900 tabular-nums">
                        {entry.referenceId}
                      </span>
                      <span className="text-neutral-600">
                        {entry.interest} · {entry.companyName}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[12px] text-neutral-500 tabular-nums">
                        <Clock className="w-3.5 h-3.5" />
                        {entry.submittedAt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
