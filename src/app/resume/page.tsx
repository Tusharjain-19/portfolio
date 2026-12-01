import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { PORTFOLIO } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Official resume of Tushar Jain: BMSCE CSBS (CGPA 9.12), React, Next.js, TypeScript, Node.js, Java, PostgreSQL, Play Store apps (2,000+ downloads), PulsePredict Co-Founder, InnoByte Web Developer Intern.',
  keywords: [
    'Tushar Jain Resume PDF',
    'Tushar Jain CV BMSCE',
    'Software Engineer Intern Resume Bengaluru',
    'Full-Stack Developer Resume Next.js Java TypeScript',
  ],
  alternates: {
    canonical: 'https://www.tusharjain.in/resume',
  },
};

export default function ResumePage() {
  const resumeUrl = PORTFOLIO.profile.resumeLink;

  return (
    <main className="bg-(--bg) text-(--ink) py-8 sm:py-12">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-(--border) pb-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-[14px] font-medium text-(--ink-2) hover:text-(--accent) transition-colors"
            >
              ← Home
            </Link>
            <h1 className="text-[20px] font-semibold text-(--ink)">
              Tushar Jain · Resume
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] border border-(--border) hover:border-(--accent) text-(--ink) text-[14px] font-medium transition-colors"
            >
              Open PDF ↗
            </a>
            <a
              href={resumeUrl}
              download="Tushar_Jain_Resume.pdf"
              className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] bg-(--accent) hover:bg-(--accent-hover) text-white dark:text-[#0E0F0E] text-[14px] font-medium transition-colors"
            >
              Download resume
            </a>
          </div>
        </div>

        <div className="w-full h-[calc(100vh-14rem)] bg-white border border-(--border) rounded-[12px] overflow-hidden">
          <iframe
            src={`${resumeUrl}#view=FitH&toolbar=0&navpanes=0`}
            className="w-full h-full border-none"
            title="Tushar Jain Resume"
          />
        </div>
      </div>
    </main>
  );
}
