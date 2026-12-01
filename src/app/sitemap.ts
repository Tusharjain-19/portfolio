import { MetadataRoute } from 'next';
import { PORTFOLIO } from '@/data/portfolio';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.tusharjain.in';
  const now = new Date();

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/work`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/work/galla`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/research`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/resume`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = PORTFOLIO.projects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const researchRoutes: MetadataRoute.Sitemap = PORTFOLIO.research.map((item) => ({
    url: `${baseUrl}/research/${item.slug}`,
    lastModified: now,
    changeFrequency: 'yearly' as const,
    priority: 0.8,
  }));

  const assetRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/Tushar_Jain_Resume.pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/llms.txt`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/llms-full.txt`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/papers/dual-uuv-system-research.pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/papers/mobile-detox-sleep-quality.pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/certificates/innobyte-internship-2026.pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/certificates/hackmatrix-2026.pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
  ];

  return [...coreRoutes, ...projectRoutes, ...researchRoutes, ...assetRoutes];
}
