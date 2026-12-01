'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ProductProject, ProjectCategory } from '@/data/types';
import ProjectCard from '@/components/ProjectCard';

const FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'Apps',
  'Business software',
  'Web platforms',
  'Hardware',
  'AI tools',
];

const BILLING_SUITE_IDS = ['billing-pos', 'invoice-pro'];

export default function WorkGrid({ projects }: { projects: ProductProject[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const paramCategory = searchParams.get('category') as 'All' | ProjectCategory | null;

  const initialFilter =
    paramCategory && FILTERS.includes(paramCategory) ? paramCategory : 'All';
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>(initialFilter);

  useEffect(() => {
    if (paramCategory && FILTERS.includes(paramCategory)) {
      setActiveFilter(paramCategory);
    } else if (!paramCategory) {
      setActiveFilter('All');
    }
  }, [paramCategory]);

  const handleFilterChange = (filter: 'All' | ProjectCategory) => {
    setActiveFilter(filter);
    const params = new URLSearchParams(searchParams.toString());
    if (filter === 'All') {
      params.delete('category');
    } else {
      params.set('category', filter);
    }
    const qs = params.toString();
    router.replace(qs ? `/work?${qs}` : '/work', { scroll: false });
  };

  const showBillingSuite = activeFilter === 'All' || activeFilter === 'Business software';
  const billingSuiteProjects = projects.filter((p) => BILLING_SUITE_IDS.includes(p.id));

  const filteredProjects = projects.filter((p) => {
    if (showBillingSuite && BILLING_SUITE_IDS.includes(p.id)) {
      return false;
    }
    if (activeFilter === 'All') return true;
    return p.category === activeFilter;
  });

  const featuredOrder = ['jaipur-ride', 'namma-ride', 'notescsbs', 'vital-health-tech'];
  const orderedProjects =
    activeFilter === 'All'
      ? [
          ...featuredOrder
            .map((id) => filteredProjects.find((p) => p.id === id))
            .filter((p): p is ProductProject => Boolean(p)),
          ...filteredProjects.filter((p) => !featuredOrder.includes(p.id)),
        ]
      : filteredProjects;

  return (
    <div className="space-y-12">
      {/* Filter Pills */}
      <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleFilterChange(filter)}
              className={`h-9 px-4 rounded-full text-[13px] font-medium border backdrop-blur-md transition-colors ${
                isActive
                  ? 'bg-(--accent) border-(--accent) text-white dark:text-[#0E0F0E]'
                  : 'bg-(--glass-bg) border-(--glass-border) text-(--ink-2) hover:border-(--accent) hover:text-(--ink)'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Galla (Billing Pro POS + Invoice Pro) */}
      {showBillingSuite && billingSuiteProjects.length > 0 && (
        <section
          id="galla"
          aria-labelledby="galla-heading"
          className="p-6 sm:p-8 glass-panel rounded-[12px] space-y-6 scroll-mt-24"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-(--border) pb-4">
            <div className="space-y-1">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--accent)">
                Product suite
              </p>
              <h2 id="galla-heading" className="text-[20px] sm:text-[24px] font-semibold text-(--ink)">
                Galla
              </h2>
            </div>
            <Link
              href="/work/galla"
              className="text-[14px] font-medium text-(--accent) hover:underline underline-offset-4 shrink-0"
            >
              Suite overview →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {billingSuiteProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx + 1} />
            ))}
          </div>
        </section>
      )}

      {/* Main Grid */}
      {orderedProjects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orderedProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={(showBillingSuite ? billingSuiteProjects.length : 0) + idx + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
