"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import StatTile from '@/components/StatTile';

const STATS = [
  { value: '22', label: 'Student respondents', source: 'Primary survey · BMSCE' },
  { value: '6.92', label: 'Mean SQI (Detox, n=5)', source: 'Out of 10 scale' },
  { value: '5.11', label: 'Mean SQI (Control, n=17)', source: 'Out of 10 scale' },
  { value: '3.18', label: 't-Statistic (df=20, p<0.01)', source: 'Two-sample t-Test' },
];

const TIMELINE_STEPS = [
  { step: '01', title: 'Survey Design', desc: 'Crafted multi-variable questionnaire capturing digital usage before sleep and sleep metrics.' },
  { step: '02', title: 'Data Collection', desc: 'Gathered 22 primary student responses via Google Forms.' },
  { step: '03', title: 'Data Cleaning', desc: 'Filtered missing entries, normalized categorical ratings, and checked outliers.' },
  { step: '04', title: 'SQI Construction', desc: 'Built a weighted Sleep Quality Index (SQI) combining latency, restfulness, and hours.' },
  { step: '05', title: 'Descriptive Analysis', desc: 'Computed group means, variance, and sample distributions.' },
  { step: '06', title: 'Hypothesis Testing', desc: 'Executed an Independent Two-Sample t-Test evaluating H₀: μ₁ = μ₂.' },
  { step: '07', title: 'Conclusion', desc: 'Rejected H₀ at 10%, 5%, and 1% significance levels (p < 0.01).' },
];

const CONTRIBUTIONS = [
  'Performed two-sample statistical calculations and t-test variance analysis.',
  'Engineered the multi-variable weighted Sleep Quality Index (SQI) formula.',
  'Formatted analytical charts and statistical summary tables for the report.',
  'Conducted peer review and data validation prior to submission.',
  'Collaborated within the 5-member course team under Statistical Modeling for Business Systems.',
];

export default function MobileDetoxDetail() {
  const [activeChart, setActiveChart] = useState<'sqi' | 'age' | 'dist'>('sqi');

  return (
    <article className="py-10 sm:py-14 max-w-[1120px] mx-auto px-5 sm:px-6 space-y-12 sm:space-y-16">
      {/* HEADER */}
      <header className="space-y-5 border-b border-(--border) pb-10">
        <nav aria-label="Breadcrumb" className="text-[13px] text-(--ink-3) flex items-center gap-2">
          <Link href="/research" className="hover:text-(--accent) transition-colors">
            Research
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-(--ink-2)">Sleep Quality Study</span>
        </nav>

        <div className="flex flex-wrap items-center gap-2 text-[13px] text-(--ink-3)">
          <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--accent)">
            Statistical study
          </span>
          <span>·</span>
          <span>5-member team study (Statistical Modeling for Business Systems, BMSCE)</span>
          <span>·</span>
          <span className="font-mono">2026</span>
        </div>

        <h1 className="font-display text-[34px] sm:text-[48px] font-normal leading-[1.1] tracking-[-0.015em] text-(--ink)">
          Does Mobile Detox Improve Sleep Quality?
        </h1>

        <p className="text-[17px] sm:text-[19px] text-(--ink-2) leading-[1.6] max-w-[68ch]">
          A 5-member team study (Statistical Modeling for Business Systems, BMSCE) exploring how bedtime mobile detox habits influence sleep quality using primary survey data, Sleep Quality Index (SQI) construction, and hypothesis testing.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="/Statistical_Data_Analysis_Report_final (1).pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] bg-(--accent) hover:bg-(--accent-hover) text-white dark:text-[#0E0F0E] text-[14px] font-medium transition-colors"
          >
            Read paper (PDF) ↗
          </a>
          <a
            href="https://github.com/Tusharjain-19"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] border border-(--border) hover:border-(--accent) text-(--ink) text-[14px] font-medium transition-colors"
          >
            GitHub ↗
          </a>
        </div>
      </header>

      {/* KEY METRICS */}
      <section aria-label="Study metrics">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <StatTile key={stat.label} value={stat.value} label={stat.label} source={stat.source} />
          ))}
        </div>
      </section>

      {/* OVERVIEW & PROBLEM STATEMENT */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 glass-panel rounded-[12px] space-y-3">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">
            Academic overview
          </p>
          <h2 className="text-[20px] font-semibold text-(--ink)">5-member team study (BMSCE)</h2>
          <p className="text-[15px] text-(--ink-2) leading-[1.65]">
            Completed as a 5-member team study in the <strong className="font-medium text-(--ink)">Statistical Modeling for Business Systems</strong> course at BMS College of Engineering. The team collected and analyzed primary survey responses to test whether bedtime mobile detox yields measurably higher sleep quality.
          </p>
        </div>

        <div className="p-6 glass-panel rounded-[12px] space-y-3">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">
            Research question
          </p>
          <h2 className="text-[20px] font-semibold text-(--ink)">Hypothesis &amp; index</h2>
          <p className="p-3.5 bg-(--surface-2) border-l-2 border-(--accent) rounded-r-[8px] text-[14px] text-(--ink-2) italic">
            &ldquo;Does reducing mobile phone usage before sleep significantly improve overall sleep quality?&rdquo;
          </p>
          <ul className="list-disc pl-5 text-[14px] text-(--ink-2) space-y-1">
            <li>Constructed a weighted Sleep Quality Index (SQI).</li>
            <li>Evaluated groups via Independent Two-Sample t-Test.</li>
          </ul>
        </div>
      </section>

      {/* INTERACTIVE DATA VISUALIZATION */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">
              Comparative analytics
            </p>
            <h2 className="text-[22px] sm:text-[26px] font-semibold text-(--ink)">
              Results breakdown (N = 22)
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ['sqi', 'SQI Comparison'],
                ['age', 'Group Ratio'],
                ['dist', 'Sleep Metrics'],
              ] as const
            ).map(([key, text]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveChart(key)}
                className={`h-9 px-3.5 rounded-full text-[13px] font-medium border transition-colors ${
                  activeChart === key
                    ? 'bg-(--accent) border-(--accent) text-white dark:text-[#0E0F0E]'
                    : 'bg-(--surface) border-(--border) text-(--ink-2) hover:border-(--accent)'
                }`}
              >
                {text}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8 glass-panel rounded-[12px]">
          {activeChart === 'sqi' && (
            <div className="space-y-5 max-w-[540px]">
              <div className="space-y-2">
                <div className="flex justify-between text-[13px] font-mono">
                  <span className="font-medium text-(--ink)">Detox Group (n = 5)</span>
                  <span className="font-medium text-(--accent)">Mean SQI: 6.92 / 10</span>
                </div>
                <div className="h-5 w-full bg-(--surface-2) rounded-full overflow-hidden border border-(--border)">
                  <div className="h-full bg-(--accent) rounded-full" style={{ width: '69.2%' }} />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[13px] font-mono">
                  <span className="text-(--ink-2)">Non-Detox Group (n = 17)</span>
                  <span className="text-(--ink-2)">Mean SQI: 5.11 / 10</span>
                </div>
                <div className="h-5 w-full bg-(--surface-2) rounded-full overflow-hidden border border-(--border)">
                  <div className="h-full bg-(--ink-3) rounded-full" style={{ width: '51.1%' }} />
                </div>
              </div>

              <p className="text-[14px] font-mono text-(--ink-2) pt-2">
                Difference: +1.81 SQI points (+35.4% higher mean score, p &lt; 0.01)
              </p>
            </div>
          )}

          {activeChart === 'age' && (
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="w-28 h-28 rounded-full border-4 border-(--accent) flex items-center justify-center bg-(--surface-2)">
                <span className="font-mono text-[18px] font-medium text-(--ink)">N = 22</span>
              </div>
              <div className="space-y-2 font-mono text-[13px] text-(--ink-2)">
                <p>Detox Group: 5 respondents (22.7%)</p>
                <p>Control Group: 17 respondents (77.3%)</p>
                <p className="font-body text-[13px] text-(--ink-3)">
                  Sample cohort: 18–22 undergraduate engineering students at BMSCE.
                </p>
              </div>
            </div>
          )}

          {activeChart === 'dist' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Restfulness', detox: '7.8', control: '5.4' },
                { label: 'Sleep Latency', detox: '15 min', control: '42 min' },
                { label: 'Disruptions', detox: '0.8/night', control: '2.3/night' },
                { label: 'Morning Alert', detox: '8.2', control: '5.1' },
              ].map((m) => (
                <div key={m.label} className="p-4 bg-(--surface-2) border border-(--border) rounded-[8px] space-y-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-(--ink-3) block">
                    {m.label}
                  </span>
                  <span className="font-mono text-[14px] font-medium text-(--accent) block">
                    Detox: {m.detox}
                  </span>
                  <span className="font-mono text-[13px] text-(--ink-2) block">
                    Control: {m.control}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* WORKFLOW + CONTRIBUTIONS */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-5">
          <h2 className="text-[22px] font-semibold text-(--ink)">Study workflow</h2>
          <div className="border-l border-(--border) pl-5 space-y-5 ml-1">
            {TIMELINE_STEPS.map((item) => (
              <div key={item.step} className="relative">
                <span className="font-mono text-[11px] text-(--accent)">STEP {item.step}</span>
                <h3 className="text-[16px] font-semibold text-(--ink)">{item.title}</h3>
                <p className="text-[14px] text-(--ink-2)">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <h2 className="text-[22px] font-semibold text-(--ink)">My contributions in the team</h2>
          <div className="p-6 bg-(--surface) border border-(--border) rounded-[12px]">
            <ul className="list-disc pl-5 space-y-2.5 text-[15px] text-(--ink-2) leading-[1.6]">
              {CONTRIBUTIONS.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </article>
  );
}
