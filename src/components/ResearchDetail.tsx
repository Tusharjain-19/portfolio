import React from 'react';
import Link from 'next/link';
import { ResearchProject } from '@/data/types';

export default function ResearchDetail({ research }: { research: ResearchProject }) {
  return (
    <article className="py-10 sm:py-14 max-w-[1120px] mx-auto px-5 sm:px-6 space-y-12">
      <header className="space-y-5 border-b border-(--border) pb-10">
        <nav aria-label="Breadcrumb" className="text-[13px] text-(--ink-3) flex items-center gap-2">
          <Link href="/research" className="hover:text-(--accent) transition-colors">
            Research
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-(--ink-2) truncate">{research.researchType}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-2 text-[13px] text-(--ink-3)">
          <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--accent)">
            {research.researchType}
          </span>
          <span>·</span>
          <span>{research.authors}</span>
          <span>·</span>
          <span className="font-mono">{research.date}</span>
          <span>·</span>
          <span>{research.status}</span>
        </div>

        <h1 className="font-display text-[30px] sm:text-[46px] font-normal leading-[1.12] tracking-[-0.015em] text-(--ink) max-w-[26ch] wrap-break-word">
          {research.title}
        </h1>

        <div className="flex flex-wrap gap-3 pt-1">
          {research.paperLink && (
            <a
              href={research.paperLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] bg-(--accent) hover:bg-(--accent-hover) text-white dark:text-[#0E0F0E] text-[14px] font-medium transition-colors"
            >
              Read paper (PDF) ↗
            </a>
          )}
          {research.researchGateLink && (
            <a
              href={research.researchGateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] border border-(--border) hover:border-(--accent) text-(--ink) text-[14px] font-medium transition-colors"
            >
              ResearchGate ↗
            </a>
          )}
        </div>
      </header>

      <div className="space-y-12 max-w-[68ch]">
        <section className="space-y-3">
          <h2 className="text-[22px] font-semibold text-(--ink)">Context</h2>
          <p className="text-[16px] sm:text-[17px] text-(--ink-2) leading-[1.65]">
            {research.problemContext}
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-[22px] font-semibold text-(--ink)">Proposed system architecture</h2>
          <p className="text-[16px] sm:text-[17px] text-(--ink-2) leading-[1.65]">
            {research.systemArchitectureSummary}
          </p>

          <div className="p-5 bg-(--surface) border border-(--border) rounded-[12px] overflow-x-auto">
            <svg width="600" height="220" viewBox="0 0 600 220" fill="none" className="min-w-[540px]">
              <defs>
                <marker id="arr-uuv" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 2 L 6 5 L 0 8 z" fill="var(--ink-3)" />
                </marker>
              </defs>
              <path d="M 140 65 L 185 65" stroke="var(--border)" strokeWidth="1.5" markerEnd="url(#arr-uuv)" />
              <path d="M 320 65 L 365 65" stroke="var(--border)" strokeWidth="1.5" markerEnd="url(#arr-uuv)" />
              <path d="M 430 100 L 430 135" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arr-uuv)" />
              <path d="M 365 170 L 265 170" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arr-uuv)" />

              <rect x="10" y="30" width="130" height="70" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
              <text x="22" y="55" fill="var(--ink)" fontWeight="600" fontSize="11">Scout UUV</text>
              <text x="22" y="72" fill="var(--ink-2)" fontSize="9">Passive sonar array</text>
              <text x="22" y="85" fill="var(--ink-3)" fontSize="9">Anomaly detection</text>

              <rect x="185" y="30" width="135" height="70" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
              <text x="197" y="55" fill="var(--ink)" fontWeight="600" fontSize="11">Inspector UUV</text>
              <text x="197" y="72" fill="var(--ink-2)" fontSize="9">Optical + sonar check</text>
              <text x="197" y="85" fill="var(--ink-3)" fontSize="9">EKF (DVL + INS)</text>

              <rect x="365" y="30" width="130" height="70" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
              <text x="377" y="55" fill="var(--ink)" fontWeight="600" fontSize="11">Acoustic Modem</text>
              <text x="377" y="72" fill="var(--ink-2)" fontSize="9">Telemetry uplink</text>
              <text x="377" y="85" fill="var(--ink-3)" fontSize="9">Relay link</text>

              <rect x="365" y="135" width="130" height="70" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
              <text x="377" y="160" fill="var(--ink)" fontWeight="600" fontSize="11">Base Station</text>
              <text x="377" y="177" fill="var(--ink-2)" fontSize="9">Cryptographic gate</text>
              <text x="377" y="190" fill="var(--accent)" fontSize="9" fontWeight="600">HITL Sign-Off</text>

              <rect x="130" y="135" width="135" height="70" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
              <text x="142" y="160" fill="var(--ink)" fontWeight="600" fontSize="11">Authorized Action</text>
              <text x="142" y="177" fill="var(--ink-2)" fontSize="9">Human-approved plan</text>
            </svg>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-[22px] font-semibold text-(--ink)">Key contributions</h2>
          <ul className="list-disc pl-5 space-y-2 text-[15px] sm:text-[16px] text-(--ink-2) leading-[1.65]">
            {research.keyContributions.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-[22px] font-semibold text-(--ink)">Core technical areas</h2>
          <div className="flex flex-wrap gap-2">
            {research.coreTechnicalAreas.map((area) => (
              <span
                key={area}
                className="px-3 py-1 rounded-full text-[13px] bg-(--surface-2) border border-(--border) text-(--ink)"
              >
                {area}
              </span>
            ))}
          </div>
        </section>

        <section className="p-6 bg-(--surface-2) border border-(--border) rounded-[12px] space-y-2">
          <h2 className="text-[14px] font-semibold uppercase tracking-[0.08em] text-(--warn)">
            Limitations &amp; scope
          </h2>
          <p className="text-[15px] text-(--ink-2) leading-[1.6]">
            {research.limitationsAndEthics}
          </p>
        </section>
      </div>
    </article>
  );
}
