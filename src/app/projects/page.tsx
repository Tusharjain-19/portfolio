import React from 'react';
import Link from 'next/link';
import { PORTFOLIO } from '@/data/portfolio';
import { ProductProject } from '@/data/types';
import { ArrowLeft, ArrowUpRight } from '@/components/Icons';

export const metadata = {
  title: "Software Engineering & IoT Projects | Tushar Jain",
  description: "Browse a detailed showcase of software engineering, fullstack React/Next.js web apps, B2B SaaS, and ESP32 embedded systems/IoT projects built by Tushar Jain, BMSCE student in Bengaluru.",
  alternates: {
    canonical: "https://www.tusharjain.in/projects",
  },
  openGraph: {
    title: "Software Engineering & IoT Projects | Tushar Jain",
    description: "Browse a detailed showcase of software engineering, fullstack React/Next.js web apps, B2B SaaS, and ESP32 embedded systems/IoT projects built by Tushar Jain, BMSCE student in Bengaluru.",
    url: "https://www.tusharjain.in/projects",
    siteName: "Tushar Jain - Engineering Portfolio",
    type: "website",
    images: [
      {
        url: "/pic2.jpeg",
        width: 800,
        height: 600,
        alt: "Tushar Jain - Projects Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Engineering & IoT Projects | Tushar Jain",
    description: "Browse a detailed showcase of software engineering, fullstack React/Next.js web apps, B2B SaaS, and ESP32 embedded systems/IoT projects.",
    images: ["/pic2.jpeg"],
  },
};

const BILLING_SUITE_IDS = ['billing-pos', 'invoice-pro'];

function ProjectArchiveCard({ project, displayIndex }: { project: ProductProject; displayIndex: number }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex flex-col bg-(--bg-secondary)/40 backdrop-blur-md border border-(--border-color) hover:border-(--accent) transition-all duration-500 hover:shadow-2xl overflow-hidden relative"
    >
      <div className="absolute top-0 right-0 p-4 opacity-5 font-mono text-7xl font-black select-none pointer-events-none z-20">
        {displayIndex < 10 ? `0${displayIndex}` : displayIndex}
      </div>

      {/* Ceramic Border Corner Accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-(--accent) opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-(--accent) opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-(--accent) opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-(--accent) opacity-0 group-hover:opacity-100 transition-opacity" />

      {project.imageUrl ? (
        <div className="w-full aspect-16/10 overflow-hidden border-b border-(--border-color) relative">
          <div className="absolute inset-0 bg-(--accent)/10 mix-blend-overlay group-hover:opacity-0 transition-opacity z-10" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.imageUrl}
            alt={`${project.title} - ${project.tagline} by Tushar Jain`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale-50 group-hover:grayscale-0"
          />
        </div>
      ) : (
        <div className="w-full aspect-16/10 overflow-hidden border-b border-(--border-color) relative bg-(--bg-primary)/70 flex flex-col items-center justify-center p-6 text-center">
          <span className="px-3 py-1 rounded-full border border-(--border-color) bg-(--bg-secondary) text-[10px] font-mono uppercase tracking-widest text-(--accent) mb-3">
            {project.techStack.join(' · ')}
          </span>
          <span className="text-2xl sm:text-3xl font-bold font-heading text-(--text-primary) group-hover:text-(--accent) transition-colors">
            {project.title}
          </span>
        </div>
      )}
      <div className="p-6 sm:p-8 flex flex-col flex-1 relative z-20 bg-linear-to-t from-(--bg-secondary) to-transparent">
        <div className="flex justify-between items-start mb-4 gap-2">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-heading text-(--text-primary) group-hover:text-(--accent) transition-colors leading-tight">
            {project.title}
          </h3>
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-(--border-color) text-(--text-primary) group-hover:bg-(--accent) group-hover:text-(--bg-primary) transition-colors shrink-0">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
        {project.tagline && (
          <span className="text-xs font-mono text-(--text-muted) uppercase tracking-widest mb-3 block">
            {project.tagline.split('|')[0].trim()}
          </span>
        )}
        {project.metric && (
          <div className="mb-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-(--bg-primary)/80 border border-(--border-color) text-[11px] font-mono text-(--accent) w-fit">
            {project.metric}
          </div>
        )}
        <p className="text-(--text-secondary) font-light text-base mt-auto line-clamp-3 leading-relaxed">
          {project.oneLineSummary}
        </p>
      </div>
    </Link>
  );
}

export default function ProjectsPage() {
  const billingSuiteProjects = PORTFOLIO.projects.filter(p => BILLING_SUITE_IDS.includes(p.id));
  const otherProjects = PORTFOLIO.projects.filter(p => !BILLING_SUITE_IDS.includes(p.id));

  return (
    <main className="theme-jodhpur bg-(--bg-primary) text-(--text-primary) selection:bg-(--accent) selection:text-(--bg-primary) transition-colors duration-500 font-body relative overflow-hidden">
      
      {/* Background Ceramic Geometry */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20"
           style={{
             backgroundImage: 'radial-gradient(circle at 2px 2px, var(--border-color) 1px, transparent 0)',
             backgroundSize: '48px 48px'
           }}
      />

      <div className="relative z-10 px-4 sm:px-6 md:px-10 lg:px-16 pb-16 sm:pb-20 max-w-7xl mx-auto space-y-12 sm:space-y-16 pt-24 sm:pt-32">
        
        {/* PAGE TITLE */}
        <header className="border-b-2 border-(--border-color) pb-8 sm:pb-12 text-center sm:text-left">
            <Link href="/" className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-(--text-muted) hover:text-(--accent) transition-colors mb-6 uppercase tracking-widest">
                <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 sm:mb-6 tracking-tight font-heading text-(--text-primary)">
              All Projects
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-(--text-secondary) font-light max-w-3xl">
                A collection of full-stack web apps, hardware prototypes, and tools I&apos;ve built.
            </p>
        </header>

        {/* SMALL-BUSINESS BILLING SUITE */}
        <section className="space-y-6 p-6 sm:p-8 border border-(--border-color) bg-(--bg-secondary)/20 rounded-2xl">
            <div className="border-b border-(--border-color) pb-4">
              <span className="text-[10px] font-mono text-(--accent) uppercase tracking-[0.2em] block mb-2">
                Product Suite
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-(--text-primary)">
                Small-Business Billing Suite: Billing Pro POS + Invoice Pro – billing and GST invoicing for small shops
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 group/all">
                {billingSuiteProjects.map((project, idx) => (
                    <ProjectArchiveCard key={project.id} project={project} displayIndex={idx + 1} />
                ))}
            </div>
        </section>

        {/* OTHER PROJECTS GRID */}
        <section>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 group/all">
                {otherProjects.map((project, idx) => (
                    <ProjectArchiveCard
                      key={project.id}
                      project={project}
                      displayIndex={billingSuiteProjects.length + idx + 1}
                    />
                ))}
            </div>
        </section>
      </div>
    </main>
  );
}
