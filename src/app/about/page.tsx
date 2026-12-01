import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { PORTFOLIO } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'About',
  description:
    'BMSCE CSBS undergraduate (CGPA 9.12), PulsePredict Co-Founder & Tech Lead, InnoByte Services Web Developer Intern, and Hackathon Finalist. Open to Summer 2027 SWE & product internships in Bengaluru or remote.',
  keywords: [
    'Tushar Jain BMSCE',
    'BMS College of Engineering CSBS 9.12 CGPA',
    'PulsePredict Co-Founder Tushar Jain',
    'InnoByte Services Web Developer Intern',
    'HackmatriX 2026 Grand Finalist',
    'Summer 2027 SWE Intern Bengaluru',
  ],
  alternates: {
    canonical: 'https://www.tusharjain.in/about',
  },
  openGraph: {
    title: 'About | Tushar Jain',
    description:
      'Background, experience timeline, BMSCE CSBS education (CGPA 9.12), skills, and credentials of Tushar Jain.',
    url: 'https://www.tusharjain.in/about',
    type: 'profile',
  },
};

const PRINCIPLES = [
  {
    title: 'Measure utility, not lines of code',
    detail: 'I ship small products into real hands early and iterate from actual usage and search metrics.',
  },
  {
    title: 'Work cleanly without reliable internet',
    detail: 'Commuters underground and small shop counters need local-first storage and fast client logic.',
  },
  {
    title: 'Bridge business constraints and systems',
    detail: 'CSBS training shapes how I balance unit economics, hardware BOM costs, and database reliability.',
  },
];

export default function AboutPage() {
  return (
    <main className="text-(--ink) py-12 sm:py-16">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-6 space-y-16 sm:space-y-24">
        {/* 1. STORY */}
        <header className="space-y-6 border-b border-(--border) pb-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--accent)">
            Background &amp; timeline
          </p>
          <h1 className="font-display text-[34px] sm:text-[48px] font-normal leading-[1.1] tracking-[-0.015em] text-(--ink)">
            About
          </h1>

          <div className="space-y-4 text-[16px] sm:text-[17px] text-(--ink-2) leading-[1.65] max-w-[68ch]">
            <p>
              I am pursuing a B.E. in Computer Science and Business Systems (CSBS) at BMS College of Engineering (BMSCE), Bengaluru (CGPA 9.12). I chose CSBS because it pairs core engineering (data structures, databases, and operating systems) with statistical modeling, finance, and operations.
            </p>
            <p>
              I build practical software and hardware products that solve everyday bottlenecks: offline metro planners in Jaipur and Bengaluru (2,000+ Play Store downloads), billing and GST tools for small shops, an academic notes hub (10,000+ search impressions), and an ESP32 elderly safety wearable.
            </p>
            <p>
              Next, I am looking for Summer 2027 software engineering or product engineering internships where I can own customer-facing features, work close to metrics, and ship reliable systems.
            </p>
          </div>
        </header>

        {/* 2. HOW I WORK */}
        <section aria-labelledby="principles-heading" className="space-y-6">
          <h2 id="principles-heading" className="text-[22px] sm:text-[28px] font-semibold tracking-[-0.01em] text-(--ink)">
            How I work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRINCIPLES.map((item, idx) => (
              <div
                key={item.title}
                className="p-6 glass-panel rounded-[12px] space-y-2 relative overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-2 right-4 font-mono text-[48px] leading-none font-black text-(--ink) opacity-[0.05] select-none pointer-events-none"
                >
                  0{idx + 1}
                </span>
                <span className="font-mono text-[12px] text-(--accent) relative z-10">0{idx + 1}</span>
                <h3 className="text-[18px] font-semibold text-(--ink) relative z-10">{item.title}</h3>
                <p className="text-[15px] text-(--ink-2) leading-[1.6] relative z-10">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. EXPERIENCE TIMELINE */}
        <section id="experience" aria-labelledby="experience-timeline-heading" className="space-y-8 scroll-mt-24">
          <h2 id="experience-timeline-heading" className="text-[22px] sm:text-[28px] font-semibold tracking-[-0.01em] text-(--ink)">
            Experience
          </h2>

          <div className="relative border-l border-(--border) pl-6 sm:pl-8 space-y-10 ml-2">
            {PORTFOLIO.experience.map((exp, idx) => (
              <div key={exp.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 rounded-full bg-(--accent) ring-4 ring-(--bg)"
                />
                <div className="p-6 glass-panel rounded-[12px] space-y-4 relative overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="absolute top-2 right-5 font-mono text-[56px] leading-none font-black text-(--ink) opacity-[0.04] select-none pointer-events-none"
                  >
                    0{idx + 1}
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="text-[18px] sm:text-[20px] font-semibold text-(--ink)">
                      {exp.role} · {exp.company}
                    </h3>
                    <span className="font-mono text-[13px] text-(--ink-3) shrink-0">
                      {exp.period} · {exp.location}
                    </span>
                  </div>

                  <ul className="list-disc pl-5 space-y-1.5 text-[15px] text-(--ink-2) leading-[1.6] max-w-[68ch]">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>

                  <div>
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
              </div>
            ))}
          </div>
        </section>

        {/* 4. EDUCATION CARD */}
        <section aria-labelledby="education-heading" className="space-y-6">
          <h2 id="education-heading" className="text-[22px] sm:text-[28px] font-semibold tracking-[-0.01em] text-(--ink)">
            Education
          </h2>
          <div className="p-6 sm:p-8 glass-panel rounded-[12px] flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-3 max-w-[68ch]">
              <h3 className="text-[20px] font-semibold text-(--ink)">
                {PORTFOLIO.education.college}
              </h3>
              <p className="text-[16px] text-(--ink-2)">
                {PORTFOLIO.education.degree}
              </p>
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3) mb-2">
                  Relevant coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO.education.courses.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1 rounded-full text-[13px] bg-(--surface-2) border border-(--border) text-(--ink-2)"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex md:flex-col md:items-end justify-between gap-2 shrink-0">
              <span className="font-mono text-[14px] text-(--ink-2)">
                {PORTFOLIO.education.period}
              </span>
              <span className="font-mono text-[24px] font-medium text-(--accent) tabular-nums">
                CGPA {PORTFOLIO.education.cgpa}
              </span>
            </div>
          </div>
        </section>

        {/* 5. SKILLS (4 GROUPS) */}
        <section aria-labelledby="skills-heading" className="space-y-6">
          <h2 id="skills-heading" className="text-[22px] sm:text-[28px] font-semibold tracking-[-0.01em] text-(--ink)">
            Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {Object.entries(PORTFOLIO.skillsGrouped).map(([group, items]) => (
              <div
                key={group}
                className="p-6 glass-panel rounded-[12px] space-y-3"
              >
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">
                  {group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-[13px] bg-(--surface-2) border border-(--border) text-(--ink)"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. CREDENTIALS (#credentials) */}
        <section id="credentials" aria-labelledby="credentials-heading" className="space-y-8 scroll-mt-24">
          <div className="space-y-2">
            <h2 id="credentials-heading" className="text-[22px] sm:text-[28px] font-semibold tracking-[-0.01em] text-(--ink)">
              Credentials &amp; recognition
            </h2>
            <p className="text-[15px] text-(--ink-2)">
              Hackathon results followed by coursework and internship certifications.
            </p>
          </div>

          <div className="glass-panel rounded-[12px] overflow-hidden">
            <div className="divide-y divide-(--border)">
              {/* Hackathons first */}
              {PORTFOLIO.hackathons.map((item) => (
                <div
                  key={item.title}
                  className="p-5 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline"
                >
                  <div className="md:col-span-4 font-semibold text-[15px] text-(--ink)">
                    {item.achievement}
                  </div>
                  <div className="md:col-span-3 text-[14px] text-(--ink-2)">
                    {item.issuer}
                  </div>
                  <div className="md:col-span-2 font-mono text-[13px] text-(--ink-3)">
                    {item.date}
                  </div>
                  <div className="md:col-span-3 md:text-right">
                    {item.certificateUrl ? (
                      <a
                        href={item.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[14px] font-medium text-(--accent) hover:underline underline-offset-4 whitespace-nowrap"
                      >
                        View certificate →
                      </a>
                    ) : item.imageUrl ? (
                      <a
                        href={item.imageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[14px] font-medium text-(--accent) hover:underline underline-offset-4 whitespace-nowrap"
                      >
                        View proof →
                      </a>
                    ) : (
                      <span className="text-[13px] text-(--ink-3)">Demo pitch</span>
                    )}
                  </div>
                </div>
              ))}

              {/* Certifications second */}
              {PORTFOLIO.certifications.map((cert) => (
                <div
                  key={cert.verifyCode}
                  className="p-5 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline"
                >
                  <div className="md:col-span-4 flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[15px] text-(--ink)">
                      {cert.title}
                    </span>
                    {cert.isThirdPartyVerified && (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-(--accent-soft) text-(--accent)">
                        Verified
                      </span>
                    )}
                  </div>
                  <div className="md:col-span-3 text-[14px] text-(--ink-2)">
                    {cert.issuer}
                  </div>
                  <div className="md:col-span-2 font-mono text-[13px] text-(--ink-3)">
                    {cert.date}
                  </div>
                  <div className="md:col-span-3 md:text-right">
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] font-medium text-(--accent) hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      View certificate →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
