import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { PORTFOLIO } from '@/data/portfolio';
import ProjectCard from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: 'Galla',
  description:
    'Galla product suite combining Billing Pro POS (with RestaurantOS) and Invoice Pro GST invoicing for small shops.',
  alternates: {
    canonical: 'https://www.tusharjain.in/work/galla',
  },
  openGraph: {
    title: 'Galla | Tushar Jain',
    description:
      'Galla product suite combining Billing Pro POS (with RestaurantOS) and Invoice Pro GST invoicing for small shops.',
    url: 'https://www.tusharjain.in/work/galla',
    type: 'website',
  },
};

export default function GallaSuitePage() {
  const billingPos = PORTFOLIO.projects.find((p) => p.id === 'billing-pos')!;
  const invoicePro = PORTFOLIO.projects.find((p) => p.id === 'invoice-pro')!;

  return (
    <main className="text-(--ink) py-10 sm:py-14">
      <article className="max-w-[1120px] mx-auto px-5 sm:px-6 space-y-12">
        <header className="space-y-5 border-b border-(--border) pb-10">
          <nav aria-label="Breadcrumb" className="text-[13px] text-(--ink-3) flex items-center gap-2">
            <Link href="/work" className="hover:text-(--accent) transition-colors">
              Work
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-(--ink-2)">Galla</span>
          </nav>

          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--accent)">
            Product suite · Business software
          </p>

          <h1 className="font-display text-[36px] sm:text-[52px] font-normal leading-[1.08] tracking-[-0.02em] text-(--ink)">
            Galla
          </h1>

          <p className="text-[17px] sm:text-[20px] text-(--ink-2) leading-[1.6] max-w-[68ch]">
            A two-product software suite built for small shops and restaurants: offline-first POS billing and RestaurantOS table/KOT operations in Billing Pro POS, paired with Java B2B GST billing in Invoice Pro.
          </p>
        </header>

        <section aria-label="Products in Galla" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProjectCard project={billingPos} index={1} />
          <ProjectCard project={invoicePro} index={2} />
        </section>

        <section className="p-6 sm:p-8 bg-(--surface-2) border border-(--border) rounded-[12px] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[16px] font-medium text-(--ink)">
            Want to see all shipped products and prototypes?
          </p>
          <Link
            href="/work"
            className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] bg-(--accent) hover:bg-(--accent-hover) text-white dark:text-[#0E0F0E] text-[14px] font-medium transition-colors shrink-0"
          >
            Back to all work →
          </Link>
        </section>
      </article>
    </main>
  );
}
