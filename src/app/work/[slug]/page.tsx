import React from 'react';
import { notFound } from 'next/navigation';
import { PORTFOLIO } from '@/data/portfolio';
import ProjectDetail from '@/components/ProjectDetail';
import StructuredData from '@/components/StructuredData';
import { Metadata } from 'next';

export async function generateStaticParams() {
  return PORTFOLIO.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const slug = (await params).slug;
  const project = PORTFOLIO.projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: project.title,
    description: project.oneLineSummary.slice(0, 155),
    keywords: [
      project.title,
      project.category,
      'Tushar Jain',
      'Tushar Jain BMSCE',
      ...project.techStack,
    ],
    alternates: {
      canonical: `https://www.tusharjain.in/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Tushar Jain`,
      description: project.oneLineSummary,
      type: 'article',
      url: `https://www.tusharjain.in/work/${project.slug}`,
      images: project.imageUrl
        ? [{ url: project.imageUrl, width: 1200, height: 630, alt: project.title }]
        : undefined,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const project = PORTFOLIO.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const schemaType =
    project.category === 'Apps' || project.category === 'Business software'
      ? 'SoftwareApplication'
      : 'CreativeWork';

  const projectData: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': schemaType,
    name: project.title,
    description: project.oneLineSummary,
    author: {
      '@type': 'Person',
      name: PORTFOLIO.profile.name,
      url: 'https://www.tusharjain.in',
    },
    url: `https://www.tusharjain.in/work/${project.slug}`,
    ...(schemaType === 'SoftwareApplication'
      ? {
          applicationCategory: project.category === 'Apps' ? 'TravelApplication' : 'BusinessApplication',
          operatingSystem: project.proofLinks?.playStore ? 'Android, Web' : 'Web',
        }
      : {}),
  };

  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.tusharjain.in' },
      { '@type': 'ListItem', position: 2, name: 'Work', item: 'https://www.tusharjain.in/work' },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
        item: `https://www.tusharjain.in/work/${project.slug}`,
      },
    ],
  };

  return (
    <main className="text-(--ink)">
      <StructuredData data={projectData} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
      />
      <ProjectDetail project={project} />
    </main>
  );
}
