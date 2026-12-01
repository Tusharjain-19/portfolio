'use client';

import React from 'react';
import Link from 'next/link';
import { PORTFOLIO } from '@/data/portfolio';

export default function Hero() {
  return (
    <section className="pt-12 sm:pt-16 pb-10 sm:pb-12 border-b border-(--border)">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-6">
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--accent) mb-4">
          CSBS · BMSCE Bengaluru · CGPA {PORTFOLIO.education.cgpa}
        </p>

        <h1 className="font-display text-[44px] sm:text-[72px] font-normal leading-[1.05] tracking-[-0.02em] text-(--ink) mb-5">
          Tushar Jain
        </h1>

        <p className="text-[16px] sm:text-[18px] font-medium text-(--ink) max-w-[68ch] mb-2">
          Computer Science and Business Systems (CSBS) Undergraduate | Full-Stack Developer | Product Builder
        </p>

        <p className="text-[17px] sm:text-[20px] text-(--ink-2) leading-[1.6] max-w-[60ch] mb-8">
          {PORTFOLIO.profile.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <Link
            href="/work"
            className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] bg-(--accent) hover:bg-(--accent-hover) text-white dark:text-[#0E0F0E] text-[14px] font-medium transition-colors"
          >
            View work
          </Link>

          <a
            href={PORTFOLIO.profile.resumeLink}
            download="Tushar_Jain_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] border border-(--border) hover:border-(--accent) text-(--ink) text-[14px] font-medium transition-colors"
          >
            Download resume
          </a>
        </div>

        <p className="text-[14px] font-medium text-(--ink-3)">
          {PORTFOLIO.profile.availability}
        </p>
      </div>
    </section>
  );
}
