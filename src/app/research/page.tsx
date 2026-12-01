import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { PORTFOLIO } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Research',
  description:
    'Conceptual frameworks and statistical modeling studies by Tushar Jain at BMSCE Bengaluru.',
  alternates: {
    canonical: 'https://www.tusharjain.in/research',
  },
  openGraph: {
    title: 'Research | Tushar Jain',
    description:
      'Conceptual frameworks and statistical modeling studies by Tushar Jain at BMSCE Bengaluru.',
    url: 'https://www.tusharjain.in/research',
    type: 'website',
  },
};

export default function ResearchHubPage() {
  return (
    <main className="text-(--ink) py-12 sm:py-16">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-6 space-y-12">
        <header className="space-y-3 border-b border-(--border) pb-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--accent)">
            Papers &amp; empirical studies
          </p>
          <h1 className="font-display text-[34px] sm:text-[48px] font-normal leading-[1.1] tracking-[-0.015em] text-(--ink)">
            Research
          </h1>
          <p className="text-[16px] sm:text-[17px] text-(--ink-2) leading-[1.65] max-w-[68ch]">
            Systems architecture frameworks and statistical modeling studies conducted independently and in academic teams.
          </p>
        </header>

        <section aria-label="Research entries" className="space-y-6">
          {PORTFOLIO.research.map((item, idx) => (
            <article
              key={item.id}
              className="p-6 sm:p-8 glass-panel rounded-[12px] space-y-5 relative overflow-hidden"
            >
              <span
                aria-hidden="true"
                className="absolute top-3 right-6 font-mono text-[60px] leading-none font-black text-(--ink) opacity-[0.05] select-none pointer-events-none"
              >
                0{idx + 1}
              </span>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-(--ink-3)">
                <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--accent)">
                  {item.researchType}
                </span>
                <span>·</span>
                <span>{item.authors}</span>
                <span>·</span>
                <span className="font-mono">{item.date}</span>
                <span>·</span>
                <span>{item.status}</span>
              </div>

              <h2 className="text-[22px] sm:text-[26px] font-semibold leading-snug text-(--ink)">
                {item.title}
              </h2>

              <p className="text-[15px] sm:text-[16px] text-(--ink-2) leading-[1.65] max-w-[68ch] line-clamp-3">
                {item.abstract}
              </p>

              <div className="p-4 bg-(--surface-2) border border-(--border) rounded-[8px] max-w-[68ch]">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3) mb-1">
                  Key findings
                </p>
                <p className="text-[14px] text-(--ink-2) leading-[1.6]">
                  {item.findings}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {item.paperLink && (
                  <a
                    href={item.paperLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] bg-(--accent) hover:bg-(--accent-hover) text-white dark:text-[#0E0F0E] text-[14px] font-medium transition-colors"
                  >
                    Read paper
                  </a>
                )}
                <Link
                  href={`/research/${item.slug}`}
                  className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] border border-(--border) hover:border-(--accent) text-(--ink) text-[14px] font-medium transition-colors"
                >
                  Overview →
                </Link>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
