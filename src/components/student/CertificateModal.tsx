'use client';

import React from 'react';
import { Icon } from '@/components/ui/Icon';
import { useApp } from '@/context/AppContext';
import { CertificateTemplate } from './CertificateTemplate';

export interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  certificate: {
    id?: string;
    certificateNumber?: string;
    studentName?: string;
    courseTitle?: string;
    instructorName?: string;
    issuedAt?: string;
  } | null;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  certificate
}) => {
  const { showToast } = useApp();

  if (!isOpen || !certificate) return null;

  const certNumber = certificate.certificateNumber || `TEACH-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
  const student = certificate.studentName || 'Verified Student';
  const course = certificate.courseTitle || 'Masterclass Curriculum';

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      const link = `${window.location.origin}/certificate/${certNumber}`;
      navigator.clipboard?.writeText(link);
      showToast({
        title: 'Verification Link Copied',
        description: 'Shareable certificate link copied to clipboard.',
        type: 'success'
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs p-2 sm:p-4 md:p-6 animate-in fade-in duration-200 print:static print:inset-auto print:overflow-visible print:bg-white print:p-0 print:backdrop-blur-none">
      <div className="flex min-h-full items-center justify-center py-2 sm:py-6 print:block print:py-0 print:min-h-0">
        <div className="relative w-full max-w-3xl bg-white rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden border border-gray-200 flex flex-col my-auto animate-in zoom-in-95 duration-200 print:shadow-none print:border-0 print:rounded-none print:max-w-full">
          {/* Modal Top Bar (Hidden on print) */}
          <div className="print:hidden flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 bg-[#f7f9fa]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#2d2f31]">
                Verified Certificate of Completion
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-[#2d2f31] hover:text-[#5022c3] hover:bg-white rounded border border-gray-200 transition-colors cursor-pointer bg-white"
              >
                <Icon name="content_copy" size={14} />
                <span>Copy Link</span>
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 text-xs font-bold text-white bg-[#5022c3] hover:bg-[#3b198f] rounded transition-colors shadow-xs cursor-pointer"
              >
                <Icon name="print" size={14} />
                <span>Print / Download PDF</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-gray-500 hover:text-[#1c1d1f] rounded-lg hover:bg-gray-100 transition-colors ml-1 cursor-pointer"
                aria-label="Close modal"
              >
                <Icon name="close" size={20} />
              </button>
            </div>
          </div>

          {/* Certificate Canvas (Printable Target) */}
          <div className="p-2 sm:p-6 bg-slate-100 print:p-0 print:bg-white">
            <CertificateTemplate
              certificateNumber={certNumber}
              studentName={student}
              courseTitle={course}
              issuedAt={certificate.issuedAt}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
