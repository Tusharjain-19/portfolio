import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ProductProject } from '@/data/types';
import { PORTFOLIO } from '@/data/portfolio';
import StatTile from '@/components/StatTile';

export default function ProjectDetail({ project }: { project: ProductProject }) {
  const currentIndex = PORTFOLIO.projects.findIndex((p) => p.id === project.id);
  const prevProject = PORTFOLIO.projects[currentIndex - 1];
  const nextProject = PORTFOLIO.projects[currentIndex + 1];
  const formattedNumber =
    currentIndex + 1 < 10 ? `0${currentIndex + 1}` : `${currentIndex + 1}`;

  return (
    <article className="py-10 sm:py-14 max-w-[1120px] mx-auto px-5 sm:px-6 space-y-12 sm:space-y-16">
      {/* 1. BREADCRUMB + 2. TITLE + ONE-LINE OUTCOME */}
      <header className="space-y-6 border-b border-(--border) pb-10 relative">
        <div className="flex items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="text-[13px] text-(--ink-3) flex items-center gap-2 min-w-0">
            <Link href="/work" className="hover:text-(--accent) transition-colors shrink-0">
              Work
            </Link>
            <span aria-hidden="true" className="shrink-0">/</span>
            <span className="text-(--ink-2) truncate">{project.title}</span>
          </nav>
          <span className="font-mono text-[13px] text-(--ink-3) tabular-nums shrink-0">
            Case study {formattedNumber}
          </span>
        </div>

        <div className="space-y-4">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--accent)">
            {project.eyebrow}
          </p>
          <h1 className="font-display text-[34px] sm:text-[52px] font-normal leading-[1.08] tracking-[-0.02em] text-(--ink) wrap-break-word">
            {project.title}
          </h1>
          <p className="text-[16px] sm:text-[20px] text-(--ink-2) leading-[1.6] max-w-[68ch]">
            {project.oneLineSummary}
          </p>
        </div>

        {/* 3. CLEAN FACT STRIP (5 metadata cells, crisp gap-px grid dividers) */}
        <dl className="grid grid-cols-2 sm:grid-cols-5 gap-px bg-(--border) border border-(--border) rounded-[12px] overflow-hidden">
          <div className="p-4 sm:px-5 sm:py-4 bg-(--surface)">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">Role</dt>
            <dd className="text-[14px] font-medium text-(--ink) mt-1">{project.role}</dd>
          </div>
          <div className="p-4 sm:px-5 sm:py-4 bg-(--surface)">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">Team</dt>
            <dd className="text-[14px] font-medium text-(--ink) mt-1">{project.team}</dd>
          </div>
          <div className="p-4 sm:px-5 sm:py-4 bg-(--surface)">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">Timeline</dt>
            <dd className="text-[13px] font-mono text-(--ink) mt-1 tabular-nums">{project.timeline}</dd>
          </div>
          <div className="p-4 sm:px-5 sm:py-4 bg-(--surface)">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">Status</dt>
            <dd className="text-[14px] font-medium text-(--ink) mt-1 inline-flex items-center gap-1.5">
              {(project.status === 'Live' || project.status === 'On Play Store') && (
                <span className="w-1.5 h-1.5 rounded-full bg-(--live)" aria-hidden="true" />
              )}
              <span>{project.status}</span>
            </dd>
          </div>
          <div className="col-span-2 sm:col-span-1 p-4 sm:px-5 sm:py-4 bg-(--surface)">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">Core stack</dt>
            <dd className="text-[13px] text-(--ink-2) mt-1">{project.techStack.slice(0, 3).join(' · ')}</dd>
          </div>
        </dl>

        {/* Action Buttons (single source of links) */}
        <div className="flex flex-wrap gap-3 pt-1">
          {project.proofLinks?.demo && (
            <a
              href={project.proofLinks.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] bg-(--accent) hover:bg-(--accent-hover) text-white dark:text-[#0E0F0E] text-[14px] font-medium transition-colors"
            >
              Live demo ↗
            </a>
          )}
          {project.proofLinks?.playStore && (
            <a
              href={project.proofLinks.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] border border-(--border) bg-(--surface) hover:border-(--accent) text-(--ink) text-[14px] font-medium transition-colors"
            >
              Play Store ↗
            </a>
          )}
          {project.proofLinks?.github && (
            <a
              href={project.proofLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] border border-(--border) bg-(--surface) hover:border-(--accent) text-(--ink) text-[14px] font-medium transition-colors"
            >
              GitHub ↗
            </a>
          )}
          {project.proofLinks?.linkedin && (
            <a
              href={project.proofLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] border border-(--border) bg-(--surface) hover:border-(--accent) text-(--ink) text-[14px] font-medium transition-colors"
            >
              LinkedIn ↗
            </a>
          )}
        </div>
      </header>

      {/* 4. STAT TILES ROW */}
      {project.stats && project.stats.length > 0 && (
        <section aria-label="Key project metrics">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {project.stats.map((stat) => (
              <StatTile key={stat.label} value={stat.value} label={stat.label} source={stat.source} />
            ))}
          </div>
        </section>
      )}

      {/* 5. HERO SCREENSHOT / VIDEO FRAME */}
      {(project.imageUrl || project.videoUrl) && (
        <section aria-label="Product preview" className="space-y-6">
          {project.videoUrl && (
            <div className="bg-(--surface) border border-(--border) rounded-[12px] p-3 sm:p-4 space-y-2">
              <div className="rounded-[8px] overflow-hidden border border-(--border) bg-black">
                <video
                  src={project.videoUrl}
                  controls
                  autoPlay={Boolean(project.videoAutoPlay)}
                  muted={Boolean(project.videoAutoPlay)}
                  loop={Boolean(project.videoAutoPlay)}
                  playsInline
                  preload={project.videoAutoPlay ? "auto" : "metadata"}
                  poster={project.imageUrl}
                  className="w-full aspect-video max-h-[480px] object-contain mx-auto"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
              <p className="text-[13px] text-(--ink-3) px-1">
                {project.videoCaption || `${project.title} walkthrough demo.`}
              </p>
            </div>
          )}

          {project.imageUrl && (
            <div className="bg-(--surface) border border-(--border) rounded-[12px] p-3 sm:p-4">
              <div className="relative w-full aspect-16/10 rounded-[8px] overflow-hidden border border-(--border) bg-(--surface-2)">
                <Image
                  src={project.detailImageUrl || project.imageUrl}
                  alt={`${project.title} interface screenshot`}
                  fill
                  priority
                  sizes="(max-width: 1120px) 100vw, 1088px"
                  className="object-contain"
                />
              </div>
            </div>
          )}
        </section>
      )}

      {/* 6. CASE STUDY SECTIONS (max 68ch reading width) */}
      <div className="space-y-12 max-w-[68ch]">
        <section className="space-y-3">
          <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.01em] text-(--ink)">
            Problem
          </h2>
          <p className="text-[16px] sm:text-[17px] text-(--ink-2) leading-[1.65]">
            {project.ideaOrigin}
          </p>
          <ul className="list-disc pl-5 space-y-2 text-[15px] sm:text-[16px] text-(--ink-2) leading-[1.65]">
            {project.problemStatement.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.01em] text-(--ink)">
            Who it&apos;s for
          </h2>
          <p className="text-[16px] sm:text-[17px] text-(--ink-2) leading-[1.65]">
            {project.whoItsFor}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.01em] text-(--ink)">
            What I built
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-[15px] sm:text-[16px] text-(--ink-2) leading-[1.65]">
            {project.solutionOverview.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 pt-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-[13px] font-medium bg-(--accent-soft) text-(--accent)"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.01em] text-(--ink)">
            How it works
          </h2>
          <p className="text-[16px] sm:text-[17px] text-(--ink-2) leading-[1.65]">
            {project.howItWorks}
          </p>

          {project.id === 'vital-health-tech' && (
            <div className="p-5 bg-(--surface) border border-(--border) rounded-[12px] overflow-x-auto">
              <svg width="600" height="160" viewBox="0 0 600 160" fill="none" className="min-w-[540px]">
                <defs>
                  <marker id="arr-pp" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 2 L 6 5 L 0 8 z" fill="var(--ink-3)" />
                  </marker>
                </defs>
                <path d="M 125 80 L 165 80" stroke="var(--border)" strokeWidth="1.5" markerEnd="url(#arr-pp)" />
                <path d="M 295 80 L 335 80" stroke="var(--border)" strokeWidth="1.5" markerEnd="url(#arr-pp)" />
                <path d="M 455 80 L 495 80" stroke="var(--border)" strokeWidth="1.5" markerEnd="url(#arr-pp)" />
                <rect x="10" y="45" width="115" height="70" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
                <text x="22" y="72" fill="var(--ink)" fontWeight="600" fontSize="11">Sensors</text>
                <text x="22" y="88" fill="var(--ink-2)" fontSize="9">MPU6050 (I2C)</text>
                <text x="22" y="101" fill="var(--ink-3)" fontSize="9">MAX30102 SpO2</text>

                <rect x="165" y="45" width="130" height="70" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
                <text x="177" y="72" fill="var(--ink)" fontWeight="600" fontSize="11">ESP32 Firmware</text>
                <text x="177" y="88" fill="var(--ink-2)" fontSize="9">FreeRTOS 50Hz C++</text>
                <text x="177" y="101" fill="var(--ink-3)" fontSize="9">Moving avg filter</text>

                <rect x="335" y="45" width="120" height="70" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
                <text x="347" y="72" fill="var(--ink)" fontWeight="600" fontSize="11">BLE + Client</text>
                <text x="347" y="88" fill="var(--ink-2)" fontSize="9">WebSocket bridge</text>
                <text x="347" y="101" fill="var(--ink-3)" fontSize="9">Emergency alerts</text>

                <rect x="495" y="45" width="95" height="70" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
                <text x="507" y="72" fill="var(--ink)" fontWeight="600" fontSize="11">Supabase</text>
                <text x="507" y="88" fill="var(--ink-2)" fontSize="9">Caregiver sync</text>
                <text x="507" y="101" fill="var(--ink-3)" fontSize="9">Alert log</text>
              </svg>
            </div>
          )}

          {project.id === 'indigo-inflight' && (
            <div className="p-5 bg-(--surface) border border-(--border) rounded-[12px] overflow-x-auto">
              <svg width="600" height="160" viewBox="0 0 600 160" fill="none" className="min-w-[540px]">
                <defs>
                  <marker id="arr-ii" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 2 L 6 5 L 0 8 z" fill="var(--ink-3)" />
                  </marker>
                </defs>
                <path d="M 135 80 L 175 80" stroke="var(--border)" strokeWidth="1.5" markerEnd="url(#arr-ii)" />
                <path d="M 305 80 L 345 80" stroke="var(--border)" strokeWidth="1.5" markerEnd="url(#arr-ii)" />
                <path d="M 465 80 L 500 80" stroke="var(--border)" strokeWidth="1.5" markerEnd="url(#arr-ii)" />
                <rect x="10" y="45" width="125" height="70" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
                <text x="22" y="72" fill="var(--ink)" fontWeight="600" fontSize="11">Local Server</text>
                <text x="22" y="88" fill="var(--ink-2)" fontSize="9">Docker media store</text>
                <text x="22" y="101" fill="var(--ink-3)" fontSize="9">Range requests</text>

                <rect x="175" y="45" width="130" height="70" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
                <text x="187" y="72" fill="var(--ink)" fontWeight="600" fontSize="11">Cabin WLAN</text>
                <text x="187" y="88" fill="var(--ink-2)" fontSize="9">Local Wi-Fi router</text>
                <text x="187" y="101" fill="var(--ink-3)" fontSize="9">No internet link</text>

                <rect x="345" y="45" width="120" height="70" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
                <text x="357" y="72" fill="var(--ink)" fontWeight="600" fontSize="11">Client Browser</text>
                <text x="357" y="88" fill="var(--ink-2)" fontSize="9">HTML5 video player</text>
                <text x="357" y="101" fill="var(--ink-3)" fontSize="9">Local buffer</text>

                <rect x="500" y="45" width="90" height="70" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
                <text x="512" y="72" fill="var(--ink)" fontWeight="600" fontSize="11">Cache</text>
                <text x="512" y="88" fill="var(--ink-2)" fontSize="9">Static UI</text>
                <text x="512" y="101" fill="var(--ink-3)" fontSize="9">0 CDN calls</text>
              </svg>
            </div>
          )}
        </section>

        <section className="space-y-3">
          <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.01em] text-(--ink)">
            Hardest challenge
          </h2>
          <p className="text-[16px] sm:text-[17px] text-(--ink-2) leading-[1.65]">
            {project.hardestTechnicalChallenge}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.01em] text-(--ink)">
            Results
          </h2>
          <p className="text-[16px] sm:text-[17px] text-(--ink-2) leading-[1.65]">
            {project.resultsSummary}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.01em] text-(--ink)">
            What I&apos;d do next
          </h2>
          <p className="text-[16px] sm:text-[17px] text-(--ink-2) leading-[1.65]">
            {project.whatIdDoNext}
          </p>
        </section>
      </div>

      {/* 7. PREV / NEXT + CLOSING CTA */}
      <footer className="pt-8 border-t border-(--border) space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            {prevProject && (
              <Link
                href={`/work/${prevProject.slug}`}
                className="editorial-card block p-5 bg-(--surface) border border-(--border) rounded-[12px]"
              >
                <span className="text-[12px] text-(--ink-3) block">← Previous</span>
                <span className="text-[16px] font-semibold text-(--ink) mt-1 block">
                  {prevProject.title}
                </span>
              </Link>
            )}
          </div>
          <div className="sm:text-right">
            {nextProject && (
              <Link
                href={`/work/${nextProject.slug}`}
                className="editorial-card block p-5 bg-(--surface) border border-(--border) rounded-[12px]"
              >
                <span className="text-[12px] text-(--ink-3) block">Next →</span>
                <span className="text-[16px] font-semibold text-(--ink) mt-1 block">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </div>
        </div>

        <div className="p-6 sm:p-8 glass-panel rounded-[12px] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[17px] font-medium text-(--ink)">
            Building something similar? Let&apos;s talk.
          </p>
          <a
            href={`mailto:${PORTFOLIO.profile.socials.email}`}
            className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] bg-(--accent) hover:bg-(--accent-hover) text-white dark:text-[#0E0F0E] text-[14px] font-medium transition-colors shrink-0"
          >
            Email me
          </a>
        </div>
      </footer>
    </article>
  );
}
