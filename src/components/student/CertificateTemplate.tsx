'use client';

import React from 'react';

export interface CertificateTemplateProps {
  certificateNumber: string;
  studentName: string;
  courseTitle: string;
  issuedAt?: string | Date;
}

function formatCertificateDate(issuedAt?: string | Date): {
  monthYearPrefix: string;
  dayNum: number;
  suffix: string;
  year: number;
} {
  const d = issuedAt ? new Date(issuedAt) : new Date();
  const safeDate = Number.isNaN(d.getTime()) ? new Date() : d;
  const months = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  const dayNum = safeDate.getDate();
  const mod100 = dayNum % 100;
  let suffix = 'th';
  if (mod100 < 11 || mod100 > 13) {
    if (dayNum % 10 === 1) suffix = 'st';
    else if (dayNum % 10 === 2) suffix = 'nd';
    else if (dayNum % 10 === 3) suffix = 'rd';
  }
  return {
    monthYearPrefix: months[safeDate.getMonth()],
    dayNum,
    suffix,
    year: safeDate.getFullYear(),
  };
}

export const CertificateTemplate: React.FC<CertificateTemplateProps> = ({
  certificateNumber,
  studentName,
  courseTitle,
  issuedAt,
}) => {
  const { monthYearPrefix, dayNum, suffix, year } = formatCertificateDate(issuedAt);

  return (
    <div
      id="printable-certificate"
      className="relative mx-auto w-full max-w-[680px] bg-white text-[#1c1d1f] select-none overflow-hidden shadow-lg print:shadow-none print:max-w-full"
      style={{
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:wght@400;500;600&display=swap');
            @media print {
              @page {
                size: A4 portrait;
                margin: 8mm;
              }
              body {
                background: #ffffff !important;
                margin: 0 !important;
                padding: 0 !important;
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
              }
              #printable-certificate {
                width: 100% !important;
                max-width: 194mm !important;
                margin: 0 auto !important;
                box-shadow: none !important;
                page-break-inside: avoid !important;
              }
            }
          `,
        }}
      />

      {/* Outer decorative margin with geometric teal/navy corner accents */}
      <div className="relative bg-[#f4f5f7] p-3 sm:p-5 overflow-hidden">
        {/* Top-Right Teal & Navy Geometric Bars */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 right-0 w-44 sm:w-56 h-24 sm:h-28 overflow-hidden"
        >
          <div className="absolute top-0 right-10 sm:right-14 w-8 sm:w-10 h-20 bg-gradient-to-b from-[#0b2239] to-[#00778b]" />
          <div className="absolute top-0 right-0 w-10 sm:w-12 h-24 bg-[#0b2239] transform skew-y-12 origin-top-right" />
          <div className="absolute top-12 right-0 w-12 sm:w-16 h-6 bg-[#00778b] transform skew-y-12" />
        </div>

        {/* Left Edge Angled Teal/Navy Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-16 -left-3 w-6 sm:w-8 h-36 bg-[#006d77] transform -skew-y-[32deg]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 -left-3 w-4 sm:w-5 h-24 bg-[#0b2239] transform -skew-y-[32deg]"
        />

        {/* Right Edge Angled Teal/Navy Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -right-3 w-6 sm:w-8 h-36 bg-[#00778b] transform skew-y-[32deg]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[54%] -right-3 w-4 sm:w-5 h-24 bg-[#0b2239] transform skew-y-[32deg]"
        />

        {/* Bottom-Left Teal & Navy Geometric Bars */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-44 sm:w-56 h-16 sm:h-20 overflow-hidden"
        >
          <div className="absolute bottom-0 left-0 w-24 sm:w-32 h-5 bg-[#0b2239]" />
          <div className="absolute bottom-0 left-20 sm:left-28 w-10 sm:w-12 h-8 bg-gradient-to-t from-[#0b2239] to-[#00778b]" />
        </div>

        {/* Subtle Tech/Geometric Watermark Background */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.07]"
          viewBox="0 0 600 840"
          fill="none"
        >
          <path d="M0 140 L110 140 L150 180 L150 320" stroke="#475569" strokeWidth="1.5" />
          <path d="M600 220 L480 220 L440 260 L440 430" stroke="#475569" strokeWidth="1.5" />
          <path d="M40 520 L130 520 L170 560 L170 720" stroke="#475569" strokeWidth="1.5" />
          <path d="M560 580 L470 580 L430 620 L430 780" stroke="#475569" strokeWidth="1.5" />
          <circle cx="150" cy="320" r="4" fill="#475569" />
          <circle cx="440" cy="430" r="4" fill="#475569" />
          <circle cx="170" cy="720" r="4" fill="#475569" />
        </svg>

        {/* Double Thin Black Frame */}
        <div className="relative z-10 border-[1.5px] border-[#1c1d1f] p-[5px] bg-white/90">
          <div className="border border-[#1c1d1f] px-5 sm:px-10 pt-6 sm:pt-8 pb-4 sm:pb-6 text-center bg-gradient-to-b from-white via-[#f8fafc] to-[#f1f5f9]">
            {/* Top T.E.A.C.H Lotus & Book Brand Emblem */}
            <div className="flex flex-col items-center justify-center">
              <svg
                width="108"
                height="62"
                viewBox="0 0 120 70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-24 sm:w-28 h-auto"
              >
                {/* Head dot */}
                <circle cx="60" cy="10" r="5" fill="#182b52" />
                {/* Center purple petal */}
                <path d="M60 18 C52 28, 52 40, 60 46 C68 40, 68 28, 60 18 Z" fill="#7c2296" />
                {/* Inner left & right petals */}
                <path d="M44 22 C42 33, 47 42, 57 46 C55 36, 51 28, 44 22 Z" fill="#0096a6" />
                <path d="M76 22 C78 33, 73 42, 63 46 C65 36, 69 28, 76 22 Z" fill="#7c2296" />
                {/* Outer left & right petals */}
                <path d="M29 31 C33 41, 42 46, 54 47 C47 39, 39 34, 29 31 Z" fill="#00a8b5" />
                <path d="M91 31 C87 41, 78 46, 66 47 C73 39, 81 34, 91 31 Z" fill="#9c27b0" />
                {/* Open book base */}
                <path
                  d="M16 55 C32 48, 48 49, 60 55 C72 49, 88 48, 104 55 L100 59 C86 53, 72 54, 60 60 C48 54, 34 53, 20 59 Z"
                  fill="#182b52"
                />
                <path
                  d="M22 61 C36 56, 48 57, 60 62 C72 57, 84 56, 98 61 L95 64 C83 60, 72 60, 60 65 C48 60, 37 60, 25 64 Z"
                  fill="#182b52"
                  opacity="0.85"
                />
              </svg>

              <div
                className="mt-1 text-lg sm:text-xl font-bold tracking-[0.26em] text-[#182b52]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                T.E.A.C.H
              </div>
              <div className="mt-0.5 flex items-center justify-center gap-2 text-[9px] sm:text-[10.5px] font-medium text-[#182b52] leading-tight">
                <span className="inline-block w-5 h-[1px] bg-[#182b52]/60" />
                <span>
                  Teacher Excellence &amp;
                  <br />
                  Early Childhood Hub
                </span>
                <span className="inline-block w-5 h-[1px] bg-[#182b52]/60" />
              </div>
            </div>

            {/* CERTIFICATE OF COMPLETION */}
            <div className="mt-6 sm:mt-8">
              <h1
                className="text-3xl sm:text-[42px] font-normal tracking-[0.22em] text-[#111827] leading-none"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                CERTIFICATE
              </h1>
              <p className="mt-2.5 text-xs sm:text-sm font-normal tracking-[0.34em] text-[#1f2937] uppercase">
                OF COMPLETION
              </p>
            </div>

            {/* PRESENTED TO */}
            <p className="mt-6 sm:mt-7 text-[11px] sm:text-xs font-medium tracking-[0.25em] text-[#1f2937] uppercase">
              PRESENTED TO
            </p>

            {/* Student Name in Elegant Cursive */}
            <div className="mt-3 sm:mt-4 max-w-md mx-auto">
              <div
                className="text-4xl sm:text-[52px] text-[#111827] leading-tight pb-1 px-2 break-words"
                style={{ fontFamily: "'Great Vibes', 'Brush Script MT', cursive" }}
              >
                {studentName}
              </div>
              <div className="h-[1px] w-full bg-[#374151]" />
            </div>

            {/* Recognition Text & Course Title */}
            <div className="mt-4 sm:mt-5 max-w-md mx-auto text-[11px] sm:text-[13px] leading-relaxed text-[#1f2937]">
              <p>
                This certificate is awarded in recognition of the successful completion of the online course{' '}
                <strong className="font-bold italic text-[#111827]">
                  “{courseTitle}.”
                </strong>
              </p>
              <p className="mt-1.5 font-bold text-[#111827] text-xs sm:text-[13px]">
                Certificate ID: {certificateNumber}
              </p>
            </div>

            {/* Signature & Date Row */}
            <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-6 sm:gap-12 max-w-md mx-auto items-end">
              {/* Director Signature */}
              <div className="flex flex-col items-center">
                <div className="h-10 sm:h-12 flex items-end justify-center pb-1">
                  <svg
                    viewBox="0 0 180 55"
                    className="w-28 sm:w-32 h-9 sm:h-10 text-[#111827]"
                    fill="none"
                  >
                    <path
                      d="M18 42 C28 16, 44 10, 48 32 C50 42, 62 18, 72 24 C78 28, 72 40, 82 36 C96 30, 110 8, 126 12 C136 14, 122 36, 134 36 C144 36, 152 24, 162 28"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="w-full h-[1px] bg-[#374151]" />
                <span className="mt-1.5 text-xs sm:text-sm italic text-[#1f2937]">Director</span>
              </div>

              {/* Date */}
              <div className="flex flex-col items-center">
                <div className="h-10 sm:h-12 flex items-end justify-center pb-1.5">
                  <span className="text-xs sm:text-sm font-extrabold italic text-[#111827]">
                    {monthYearPrefix} {dayNum}
                    <sup className="text-[9px] font-bold">{suffix}</sup> {year}
                  </span>
                </div>
                <div className="w-full h-[1px] bg-[#374151]" />
                <span className="mt-1.5 text-xs sm:text-sm italic text-[#1f2937]">Date</span>
              </div>
            </div>

            {/* Bottom 4 Accreditation Badges */}
            <div className="mt-8 sm:mt-10 pt-2 grid grid-cols-4 gap-2 sm:gap-4 items-center justify-items-center max-w-lg mx-auto">
              {/* NSDC */}
              <div className="flex flex-col items-center text-center">
                <div className="text-[11px] sm:text-[13px] font-black tracking-[0.14em] text-[#111827]">
                  N<span className="text-[#00778b]">•</span>S<span className="text-[#00778b]">•</span>D
                  <span className="text-[#00778b]">•</span>C
                </div>
                <div className="w-12 sm:w-14 h-[1.5px] bg-[#111827] my-0.5" />
                <span className="text-[5.5px] sm:text-[6.5px] font-semibold text-[#374151] leading-tight">
                  Training Partner with ID: TP100102
                </span>
              </div>

              {/* ISO 21001:2018 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border-[1.5px] border-[#1e40af] flex flex-col items-center justify-center bg-white">
                  <span className="text-[8px] sm:text-[9px] font-black text-[#1e3a8a] leading-none">ISO</span>
                  <span className="text-[6px] sm:text-[6.5px] font-bold text-[#1e3a8a] leading-tight mt-0.5">
                    21001:2018
                  </span>
                </div>
              </div>

              {/* ISO 27001:2022 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border-[1.5px] border-[#1e40af] flex flex-col items-center justify-center bg-white">
                  <span className="text-[8px] sm:text-[9px] font-black text-[#1e3a8a] leading-none">ISO</span>
                  <span className="text-[6px] sm:text-[6.5px] font-bold text-[#1e3a8a] leading-tight mt-0.5">
                    27001:2022
                  </span>
                </div>
              </div>

              {/* MSME */}
              <div className="flex flex-col items-center text-center">
                <div className="text-[11px] sm:text-[13px] font-black tracking-[0.08em] text-[#1d4ed8] border-b border-[#1d4ed8] pb-0.5">
                  MSME
                </div>
                <span className="text-[5.5px] sm:text-[6.5px] font-semibold text-[#1e40af] leading-tight mt-0.5">
                  Registered Educational Partner
                </span>
              </div>
            </div>

            {/* Bottom Divider & Website Footer */}
            <div className="mt-4 sm:mt-5 pt-2 border-t border-[#374151] text-[9px] sm:text-[10px] font-medium text-[#1f2937]">
              www.morenateach.com | A unit of Morena Technologies Pvt. Ltd.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
