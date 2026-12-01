import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ProductProject, ProjectStatus } from '@/data/types';

function StatusBadge({ status }: { status: ProjectStatus }) {
  const isLive = status === 'Live' || status === 'On Play Store';
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[12px] font-medium border border-(--border) bg-(--surface-2) text-(--ink-2) shrink-0">
      {isLive && <span className="w-1.5 h-1.5 rounded-full bg-(--live)" aria-hidden="true" />}
      <span>{status}</span>
    </span>
  );
}

export default function ProjectCard({
  project,
  href,
  index,
}: {
  project: ProductProject;
  href?: string;
  index?: number;
}) {
  const formattedIndex =
    typeof index === 'number' ? (index < 10 ? `0${index}` : `${index}`) : null;

  return (
    <Link
      href={href || `/work/${project.slug}`}
      data-cursor-text="View"
      className="editorial-card group flex flex-col border rounded-[12px] overflow-hidden h-full relative"
    >
      {/* 16:10 Screenshot or Clean Typographic Frame */}
      <div className="relative w-full aspect-16/10 bg-(--surface-2) border-b border-(--border) overflow-hidden">
        {formattedIndex && (
          <span
            aria-hidden="true"
            className="absolute top-2.5 right-3.5 z-10 font-mono text-[44px] leading-none font-black text-(--ink) opacity-[0.07] select-none pointer-events-none"
          >
            {formattedIndex}
          </span>
        )}
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={`${project.title}: ${project.cardSummary}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1120px) 50vw, 360px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : project.videoUrl ? (
          <video
            src={project.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`${project.title} demo preview`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-(--surface-2)">
            <span className="text-[12px] font-mono uppercase tracking-[0.08em] text-(--accent) mb-2">
              {project.techStack.slice(0, 3).join(' · ')}
            </span>
            <span className="font-display text-[28px] leading-tight text-(--ink)">
              {project.title}
            </span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-1 gap-3 relative">
        {formattedIndex && (
          <span
            aria-hidden="true"
            className="absolute top-3 right-5 font-mono text-[48px] leading-none font-black text-(--ink) opacity-[0.05] select-none pointer-events-none"
          >
            {formattedIndex}
          </span>
        )}

        <div className="flex items-center justify-between gap-2 relative z-10">
          <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--ink-3)">
            {project.eyebrow}
          </span>
          <StatusBadge status={project.status} />
        </div>

        <h3 className="text-[20px] font-semibold leading-snug text-(--ink) group-hover:text-(--accent) transition-colors relative z-10">
          {project.title}
        </h3>

        <p className="text-[15px] text-(--ink-2) leading-[1.55] line-clamp-2 relative z-10">
          {project.cardSummary}
        </p>

        {project.metric && (
          <p className="font-mono text-[13px] text-(--ink-2) tabular-nums relative z-10">
            {project.metric}
          </p>
        )}

        <div className="flex flex-wrap gap-1.5 pt-1 relative z-10">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-(--accent-soft) text-(--accent)"
            >
              {tech}
            </span>
          ))}
        </div>

        <span className="mt-auto pt-3 text-[14px] font-medium text-(--accent) group-hover:underline underline-offset-4 inline-flex items-center gap-1 relative z-10">
          View case study →
        </span>
      </div>
    </Link>
  );
}
