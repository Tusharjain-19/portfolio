import React from 'react';
import { notFound } from 'next/navigation';
import { PORTFOLIO } from '@/data/portfolio';
import ResearchDetail from '@/components/ResearchDetail';
import MobileDetoxDetail from '@/components/projects/MobileDetoxDetail';
import StructuredData from '@/components/StructuredData';
import { Metadata } from 'next';

export async function generateStaticParams() {
  return PORTFOLIO.research.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const slug = (await params).slug;
  const research = PORTFOLIO.research.find((p) => p.slug === slug);

  if (!research) {
    return { title: 'Research Not Found' };
  }

  return {
    title: research.title,
    description: research.abstract.slice(0, 155),
    alternates: {
      canonical: `https://www.tusharjain.in/research/${research.slug}`,
    },
    openGraph: {
      title: `${research.title} | Tushar Jain`,
      description: research.abstract,
      type: 'article',
      url: `https://www.tusharjain.in/research/${research.slug}`,
    },
  };
}

export default async function ResearchPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const research = PORTFOLIO.research.find((p) => p.slug === slug);

  if (!research) {
    notFound();
  }

  const researchData = {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: research.title,
    description: research.abstract,
    author: {
      '@type': 'Person',
      name: PORTFOLIO.profile.name,
      url: 'https://www.tusharjain.in',
    },
    url: `https://www.tusharjain.in/research/${research.slug}`,
  };

  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tusharjain.in' },
      { '@type': 'ListItem', position: 2, name: 'Research', item: 'https://www.tusharjain.in/research' },
      {
        '@type': 'ListItem',
        position: 3,
        name: research.title,
        item: `https://www.tusharjain.in/research/${research.slug}`,
      },
    ],
  };

  return (
    <main className="text-(--ink)">
      <StructuredData data={researchData as Record<string, unknown>} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
      />
      {slug === 'mobile-detox-sleep-quality' ? (
        <MobileDetoxDetail />
      ) : (
        <ResearchDetail research={research} />
      )}
    </main>
  );
}
