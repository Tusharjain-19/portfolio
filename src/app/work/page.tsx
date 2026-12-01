import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { PORTFOLIO } from '@/data/portfolio';
import WorkGrid from '@/components/WorkGrid';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Case studies across Android apps (Jaipur Ride, Namma Ride), POS & GST software (Billing Pro POS, RestaurantOS, Invoice Pro), AI MCP tools (Deploy MCP), FinTech split-payment routing, and ESP32 IoT by Tushar Jain.',
  keywords: [
    'Tushar Jain projects',
    'Jaipur Ride case study',
    'Namma Ride Bengaluru Metro app',
    'Billing Pro POS RestaurantOS',
    'Invoice Pro Java GST',
    'Deploy MCP CLI',
    'PulsePredict ESP32 wearable',
    'Split-Payment Razorpay Node.js',
    'Full-stack portfolio India',
  ],
  alternates: {
    canonical: 'https://www.tusharjain.in/work',
  },
  openGraph: {
    title: 'Work | Tushar Jain',
    description:
      'Mobile apps, business software, web platforms, embedded hardware, and AI developer tools shipped by Tushar Jain.',
    url: 'https://www.tusharjain.in/work',
    type: 'website',
  },
};

export default function WorkPage() {
  return (
    <main className="text-(--ink) py-12 sm:py-16">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-6 space-y-10">
        <header className="space-y-3 border-b border-(--border) pb-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-(--accent)">
            Portfolio archive
          </p>
          <h1 className="font-display text-[34px] sm:text-[48px] font-normal leading-[1.1] tracking-[-0.015em] text-(--ink)">
            Work
          </h1>
          <p className="text-[16px] sm:text-[17px] text-(--ink-2) leading-[1.65] max-w-[68ch]">
            Products, business software, web platforms, and hardware prototypes built and measured in production.
          </p>
        </header>

        <Suspense fallback={<div className="h-96 rounded-[12px] bg-(--surface-2) border border-(--border)" />}>
          <WorkGrid projects={PORTFOLIO.projects} />
        </Suspense>
      </div>
    </main>
  );
}
