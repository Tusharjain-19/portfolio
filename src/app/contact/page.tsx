import React from 'react';
import { Metadata } from 'next';
import { PORTFOLIO } from '@/data/portfolio';
import CopyEmailButton from '@/components/CopyEmailButton';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Hire or contact Tushar Jain (BMSCE CSBS, CGPA 9.12) for Summer 2027 Software Engineering, Full-Stack, Backend, or Product Engineering internships in Bengaluru or remote.',
  keywords: [
    'Hire Tushar Jain',
    'Tushar Jain email LinkedIn GitHub',
    'Summer 2027 SWE intern candidate Bengaluru',
    'Full-Stack Intern India contact',
  ],
  alternates: {
    canonical: 'https://www.tusharjain.in/contact',
  },
  openGraph: {
    title: 'Contact | Tushar Jain',
    description:
      'Contact Tushar Jain for Summer 2027 SWE or product engineering internships, freelance MVPs, or collaborations.',
    url: 'https://www.tusharjain.in/contact',
    type: 'website',
  },
};

export default function ContactPage() {
  const { email, linkedin, github } = PORTFOLIO.profile.socials;

  return (
    <main className="text-(--ink) py-12 sm:py-16">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-6 space-y-12">
        <header className="space-y-4 border-b border-(--border) pb-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--accent)">
            Get in touch
          </p>
          <h1 className="font-display text-[34px] sm:text-[48px] font-normal leading-[1.1] tracking-[-0.015em] text-(--ink)">
            Let&apos;s talk
          </h1>
          <div className="text-[16px] sm:text-[17px] text-(--ink-2) leading-[1.65] max-w-[68ch] space-y-1">
            <p>
              {PORTFOLIO.profile.availability} (Bengaluru on-site or remote) and product-focused software builds.
            </p>
            <p className="text-[14px] text-(--ink-3)">
              I reply within 48 hours.
            </p>
          </div>
        </header>

        {/* Email Card */}
        <section className="p-6 sm:p-8 glass-panel rounded-[12px] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">
              Email
            </p>
            <p className="font-mono text-[20px] sm:text-[26px] font-medium text-(--ink) break-all">
              {email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <CopyEmailButton email={email} />
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] bg-(--accent) hover:bg-(--accent-hover) text-white dark:text-[#0E0F0E] text-[14px] font-medium transition-colors"
            >
              Email me
            </a>
          </div>
        </section>

        {/* Profiles & Resume */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-card p-6 bg-(--surface) border border-(--border) rounded-[12px] flex items-center justify-between"
          >
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">
                Network
              </p>
              <p className="text-[18px] font-semibold text-(--ink) mt-1">LinkedIn</p>
            </div>
            <span className="text-(--accent) text-[14px] font-medium">↗</span>
          </a>

          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-card p-6 bg-(--surface) border border-(--border) rounded-[12px] flex items-center justify-between"
          >
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">
                Code
              </p>
              <p className="text-[18px] font-semibold text-(--ink) mt-1">GitHub</p>
            </div>
            <span className="text-(--accent) text-[14px] font-medium">↗</span>
          </a>

          <a
            href={PORTFOLIO.profile.resumeLink}
            download="Tushar_Jain_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-card p-6 bg-(--surface) border border-(--border) rounded-[12px] flex items-center justify-between"
          >
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">
                PDF
              </p>
              <p className="text-[18px] font-semibold text-(--ink) mt-1">Download resume</p>
            </div>
            <span className="text-(--accent) text-[14px] font-medium">↗</span>
          </a>
        </section>
      </div>
    </main>
  );
}
