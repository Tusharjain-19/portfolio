import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Hero from '@/components/Hero';
import StatTile from '@/components/StatTile';
import ProjectCard from '@/components/ProjectCard';
import ScrollReveal from '@/components/ScrollReveal';
import { PORTFOLIO } from '@/data/portfolio';

export default function Home() {
  const jaipurRide = PORTFOLIO.projects.find((p) => p.id === 'jaipur-ride')!;
  const nammaRide = PORTFOLIO.projects.find((p) => p.id === 'namma-ride')!;
  const notesCsbs = PORTFOLIO.projects.find((p) => p.id === 'notescsbs')!;
  const billingPos = PORTFOLIO.projects.find((p) => p.id === 'billing-pos')!;

  return (
    <main className="text-(--ink)">
      {/* 1. HERO */}
      <Hero />

      <div className="max-w-[1120px] mx-auto px-5 sm:px-6 py-16 sm:py-24 space-y-16 sm:space-y-24">
        {/* 2. PROOF BAR */}
        <section aria-label="Key product metrics">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatTile value="2,000+" label="Play Store downloads" source="Jaipur Ride · Dec 2026" />
            <StatTile value="100,000+" label="Website impressions" source="Jaipur Ride · Dec 2026" />
            <StatTile value="250+" label="Monthly active users" source="Jaipur Ride · Dec 2026" />
            <StatTile value="Top 10" label="Out of 500+ teams" source="Conference 2.0 · 2026" />
          </div>
        </section>

        {/* 3. SELECTED WORK */}
        <section aria-labelledby="selected-work-heading" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-(--border) pb-4">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3) mb-1">
                Selected work
              </p>
              <h2 id="selected-work-heading" className="text-[22px] sm:text-[28px] font-semibold tracking-[-0.01em] text-(--ink)">
                Shipped products &amp; software
              </h2>
            </div>
            <Link
              href="/work"
              className="text-[14px] font-medium text-(--accent) hover:underline underline-offset-4 shrink-0"
            >
              All work →
            </Link>
          </div>

          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ProjectCard project={jaipurRide} index={1} />
              <ProjectCard project={nammaRide} index={2} />

              {/* Galla Card (1 link, whole card) */}
              <Link
                href="/work#galla"
                data-cursor-text="View"
                className="editorial-card group flex flex-col bg-(--surface) border border-(--border) rounded-[12px] overflow-hidden h-full relative"
              >
                <div className="relative w-full aspect-16/10 bg-(--surface-2) border-b border-(--border) overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 right-3.5 z-10 font-mono text-[44px] leading-none font-black text-(--ink) opacity-[0.07] select-none pointer-events-none"
                  >
                    03
                  </span>
                  {billingPos.imageUrl && (
                    <Image
                      src={billingPos.imageUrl}
                      alt="Galla: Billing Pro POS and Invoice Pro"
                      fill
                      sizes="(max-width: 768px) 100vw, 540px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1 gap-3 relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-5 font-mono text-[48px] leading-none font-black text-(--ink) opacity-[0.05] select-none pointer-events-none"
                  >
                    03
                  </span>
                  <div className="flex items-center justify-between gap-2 relative z-10">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">
                      Business software · Suite
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[12px] font-medium border border-(--border) bg-(--surface-2) text-(--ink-2)">
                      <span className="w-1.5 h-1.5 rounded-full bg-(--live)" aria-hidden="true" />
                      <span>Live</span>
                    </span>
                  </div>
                  <h3 className="text-[20px] font-semibold leading-snug text-(--ink) group-hover:text-(--accent) transition-colors relative z-10">
                    Galla
                  </h3>
                  <p className="text-[15px] text-(--ink-2) leading-[1.55] line-clamp-2 relative z-10">
                    Billing Pro POS + Invoice Pro: offline POS billing, thermal printing, and Java GST invoicing for small shops.
                  </p>
                  <p className="font-mono text-[13px] text-(--ink-2) relative z-10">
                    2 products · React + Java
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1 relative z-10">
                    {['React 19', 'TypeScript', 'Dexie.js', 'Java'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-(--accent-soft) text-(--accent)"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="mt-auto pt-3 text-[14px] font-medium text-(--accent) group-hover:underline underline-offset-4 inline-flex items-center gap-1 relative z-10">
                    Explore Galla →
                  </span>
                </div>
              </Link>

              <ProjectCard project={notesCsbs} index={4} />
            </div>
          </ScrollReveal>
        </section>

        {/* 4. EXPERIENCE SNAPSHOT */}
        <section aria-labelledby="experience-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-(--border) pb-4">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3) mb-1">
                Experience
              </p>
              <h2 id="experience-heading" className="text-[22px] sm:text-[28px] font-semibold tracking-[-0.01em] text-(--ink)">
                Roles &amp; internships
              </h2>
            </div>
            <Link
              href="/about#experience"
              className="text-[14px] font-medium text-(--accent) hover:underline underline-offset-4 shrink-0"
            >
              Full timeline →
            </Link>
          </div>

          <ScrollReveal>
            <div className="divide-y divide-(--border) glass-panel rounded-[12px] overflow-hidden">
              {PORTFOLIO.experience.map((exp, idx) => (
                <div key={exp.id} className="p-6 flex flex-col md:flex-row md:items-start md:justify-between gap-4 relative overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="hidden md:block absolute top-2 right-5 font-mono text-[54px] leading-none font-black text-(--ink) opacity-[0.04] select-none pointer-events-none"
                  >
                    0{idx + 1}
                  </span>
                  <div className="space-y-2 max-w-[68ch] relative z-10">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h3 className="text-[18px] font-semibold text-(--ink)">
                        {exp.role} · {exp.company}
                      </h3>
                    </div>
                    <p className="text-[15px] text-(--ink-2) leading-[1.6]">
                      {exp.summary}
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-[14px] text-(--ink-2)">
                      {exp.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex md:flex-col md:items-end justify-between gap-2 shrink-0">
                    <div className="text-left md:text-right">
                      <p className="font-mono text-[13px] text-(--ink-2)">{exp.period}</p>
                      <p className="text-[12px] text-(--ink-3)">{exp.location}</p>
                    </div>
                    {exp.isExternal ? (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[14px] font-medium text-(--accent) hover:underline underline-offset-4"
                      >
                        {exp.linkLabel} →
                      </a>
                    ) : (
                      <Link
                        href={exp.link}
                        className="text-[14px] font-medium text-(--accent) hover:underline underline-offset-4"
                      >
                        {exp.linkLabel} →
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* 5. RESEARCH */}
        <section aria-labelledby="research-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-(--border) pb-4">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3) mb-1">
                Research
              </p>
              <h2 id="research-heading" className="text-[22px] sm:text-[28px] font-semibold tracking-[-0.01em] text-(--ink)">
                Academic papers &amp; studies
              </h2>
            </div>
            <Link
              href="/research"
              className="text-[14px] font-medium text-(--accent) hover:underline underline-offset-4 shrink-0"
            >
              All research →
            </Link>
          </div>

          <ScrollReveal>
            <div className="divide-y divide-(--border) glass-panel rounded-[12px] overflow-hidden">
              {PORTFOLIO.research.map((paper, idx) => (
                <Link
                  key={paper.id}
                  href={`/research/${paper.slug}`}
                  data-cursor-text="Read"
                  className="group p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-(--surface-2) transition-colors first:rounded-t-[12px] last:rounded-b-[12px] relative overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute top-2 right-5 font-mono text-[52px] leading-none font-black text-(--ink) opacity-[0.04] select-none pointer-events-none"
                  >
                    0{idx + 1}
                  </span>
                  <div className="space-y-1.5 max-w-[68ch] relative z-10">
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-(--ink-3)">
                      <span className="font-semibold uppercase tracking-[0.08em] text-(--accent)">
                        {paper.researchType}
                      </span>
                      <span>·</span>
                      <span>{paper.authors}</span>
                      <span>·</span>
                      <span className="font-mono">{paper.date}</span>
                    </div>
                    <h3 className="text-[18px] font-semibold text-(--ink) group-hover:text-(--accent) transition-colors">
                      {paper.title}
                    </h3>
                    <p className="text-[14px] text-(--ink-2) line-clamp-2">
                      {paper.abstract}
                    </p>
                  </div>
                  <span className="text-[14px] font-medium text-(--accent) shrink-0">
                    Read paper →
                  </span>
                </Link>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* 6. RECOGNITION STRIP */}
        <section aria-labelledby="recognition-heading" className="space-y-4">
          <div className="flex items-center justify-between border-b border-(--border) pb-3">
            <h2 id="recognition-heading" className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">
              Recognition
            </h2>
            <Link
              href="/about#credentials"
              className="text-[14px] font-medium text-(--accent) hover:underline underline-offset-4"
            >
              Credentials →
            </Link>
          </div>
          <p className="text-[15px] text-(--ink-2) leading-[1.6]">
            HackmatriX Grand Finalist · Conference 2.0 Top 10 (500+ teams) · Frontend Wars Finalist · JIC Accelerator 7.0 Pitch
          </p>
        </section>

        {/* 7. CLOSING CTA */}
        <section aria-labelledby="cta-heading" className="p-8 sm:p-10 glass-panel rounded-[12px] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 id="cta-heading" className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.01em] text-(--ink)">
              Have a product idea or an internship role? Let&apos;s talk.
            </h2>
            <p className="text-[14px] text-(--ink-2)">
              {PORTFOLIO.profile.availability} · Replies within 48 hours.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`mailto:${PORTFOLIO.profile.socials.email}`}
              className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] bg-(--accent) hover:bg-(--accent-hover) text-white dark:text-[#0E0F0E] text-[14px] font-medium transition-colors"
            >
              Email me
            </a>
            <a
              href={PORTFOLIO.profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] border border-(--border) bg-(--surface) hover:border-(--accent) text-(--ink) text-[14px] font-medium transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
