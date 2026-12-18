'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { CertificateTemplate } from './CertificateTemplate';

export interface PublicCertificateCardProps {
  certificateNumber: string;
  studentName: string;
  courseTitle: string;
  instructorName?: string;
  issuedAt?: string | Date;
  courseSlug?: string;
  isValid?: boolean;
}

export const PublicCertificateCard: React.FC<PublicCertificateCardProps> = ({
  certificateNumber,
  studentName,
  courseTitle,
  instructorName = 'aarav sharma',
  issuedAt,
  courseSlug,
  isValid = true
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex flex-col items-center justify-center p-3 sm:p-6 antialiased selection:bg-amber-100">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media print {
              body {
                background: white !important;
                margin: 0 !important;
                padding: 0 !important;
              }
              .no-print, header, footer, nav {
                display: none !important;
              }
              #printable-certificate {
                padding: 0 !important;
                margin: 0 auto !important;
                width: 100% !important;
                max-width: 100% !important;
                box-shadow: none !important;
              }
            }
          `
        }}
      />

      {/* Main Certificate Card Wrapper (Matches CertificateModal 100%) */}
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 flex flex-col my-4 sm:my-8">
        {/* Top Bar (Hidden on print) */}
        <div className="no-print print:hidden flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-gray-200 bg-[#f7f9fa]">
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${isValid ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
            <span className="text-xs font-bold uppercase tracking-wider text-[#2d2f31]">
              {isValid ? 'Verified Certificate of Completion' : 'Revoked Certificate'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#2d2f31] hover:text-[#5022c3] hover:bg-white rounded-lg border border-gray-200 transition-colors cursor-pointer bg-white shadow-xs"
              title="Copy shareable certificate verification link"
            >
              <Icon name={copied ? 'check' : 'content_copy'} size={14} className={copied ? 'text-emerald-600' : ''} />
              <span>{copied ? 'Link Copied!' : 'Copy Link'}</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-[#5022c3] hover:bg-[#3b198f] rounded-lg transition-colors shadow-xs cursor-pointer"
              title="Print or download high-resolution PDF certificate"
            >
              <Icon name="print" size={14} />
              <span>Print / Download PDF</span>
            </button>
          </div>
        </div>

        {/* Certificate Canvas (Printable Target - Exactly matches CertificateModal) */}
        <div className="p-2 sm:p-6 bg-slate-100 print:p-0 print:bg-white">
          <CertificateTemplate
            certificateNumber={certificateNumber}
            studentName={studentName}
            courseTitle={courseTitle}
            issuedAt={issuedAt}
          />
        </div>

        {/* Bottom Helpful Navigation Bar (Hidden on print) */}
        <div className="no-print print:hidden px-6 py-3.5 bg-gray-50 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500">
          <span>Official verifiable credential issued by Morena Teach Academy.</span>
          <div className="flex items-center gap-3">
            {courseSlug && (
              <Link
                href={`/courses/${courseSlug}`}
                className="text-[#5022c3] hover:underline font-bold"
              >
                View Course Curriculum →
              </Link>
            )}
            <Link
              href="/"
              className="text-gray-600 hover:text-gray-900 hover:underline"
            >
              Platform Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
