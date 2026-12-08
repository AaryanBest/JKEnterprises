import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { POLICY_DOCUMENTS } from '../data/catalog';

interface PolicyModalProps {
  policyId: 'terms' | 'iso' | 'privacy' | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyId, onClose }) => {
  useEffect(() => {
    if (!policyId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [policyId, onClose]);

  if (!policyId) return null;

  const doc = POLICY_DOCUMENTS[policyId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-surface-white rounded-lg shadow-xl border border-neutral-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-neutral-200 flex items-start justify-between gap-4">
          <div>
            <span className="text-[12px] font-bold uppercase tracking-wider text-blue-600 block mb-1">
              {doc.reference}
            </span>
            <h3
              id="policy-modal-title"
              className="font-display text-[1.375rem] font-bold text-neutral-900"
            >
              {doc.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document"
            className="p-2 rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          {doc.sections.map((section) => (
            <div key={section.heading}>
              <h4 className="font-display text-[1rem] font-bold text-neutral-900 mb-1">
                {section.heading}
              </h4>
              <p className="text-[14px] leading-[1.6] text-neutral-600">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 bg-surface-tint border-t border-neutral-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[14px] font-medium transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
