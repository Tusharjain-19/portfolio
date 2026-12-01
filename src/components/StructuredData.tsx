import { PORTFOLIO } from '@/data/portfolio';

interface StructuredDataProps {
  data?: Record<string, unknown>;
}

export default function StructuredData({ data }: StructuredDataProps) {
  const personData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://www.tusharjain.in/#person',
    name: 'Tushar Jain',
    givenName: 'Tushar',
    familyName: 'Jain',
    alternateName: [
      'tusharjain',
      'Tushar Jain BMSCE',
      'Tushar Jain CSBS',
      'Tushar Jain Bengaluru',
      'Tushar Jain Jaipur',
      'tusharjain.in',
    ],
    jobTitle: PORTFOLIO.profile.role,
    url: 'https://www.tusharjain.in',
    mainEntityOfPage: 'https://www.tusharjain.in',
    image: 'https://www.tusharjain.in/images/projects/jaipur-ride-poster.png',
    email: `mailto:${PORTFOLIO.profile.socials.email}`,
    knowsLanguage: ['English', 'Hindi'],
    nationality: {
      '@type': 'Country',
      name: 'India',
    },
    birthPlace: {
      '@type': 'Place',
      name: 'Jaipur, Rajasthan, India',
    },
    homeLocation: {
      '@type': 'Place',
      name: 'Bengaluru, Karnataka, India',
    },
    sameAs: [
      PORTFOLIO.profile.socials.linkedin,
      PORTFOLIO.profile.socials.github,
      PORTFOLIO.profile.socials.twitter,
      'https://www.researchgate.net/profile/Tushar-Jain-135',
    ],
    description: PORTFOLIO.profile.bio,
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'BMS College of Engineering',
      alternateName: ['BMSCE'],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
    },
    hasCredential: PORTFOLIO.certifications.map((cert) => ({
      '@type': 'EducationalOccupationalCredential',
      name: cert.title,
      credentialCategory: 'certificate',
      recognizedBy: {
        '@type': 'Organization',
        name: cert.issuer,
      },
    })),
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Full-Stack Software Engineer & Product Builder',
      occupationLocation: {
        '@type': 'City',
        name: 'Bengaluru, Karnataka, India',
      },
      skills: 'React, Next.js, TypeScript, Node.js, Java, C++, PostgreSQL, Supabase, Razorpay API, MCP, ESP32',
    },
    seeks: {
      '@type': 'Demand',
      name: 'Summer 2027 Software Engineering & Product Engineering Internships (Bengaluru or Remote)',
    },
    knowsAbout: [
      ...PORTFOLIO.skills,
      'Full-Stack Web Development',
      'Product Engineering',
      'Model Context Protocol (MCP)',
      'Point of Sale (POS) Software',
      'ESC/POS Thermal Receipt Printing',
      'UPI & Razorpay Split Payments',
      'Offline-First PWA & IndexedDB',
      'Google Play Android Publishing',
      'PostgreSQL Row Level Security (RLS)',
      'Technical SEO & Search Analytics',
      'Embedded Systems (ESP32 & BLE)',
    ],
  };

  const websiteData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://www.tusharjain.in/#website',
    url: 'https://www.tusharjain.in',
    name: 'Tushar Jain',
    alternateName: ['tusharjain.in', 'Tushar Jain Portfolio', 'Tushar Jain BMSCE'],
    description: PORTFOLIO.profile.bio,
    inLanguage: 'en-IN',
    publisher: {
      '@id': 'https://www.tusharjain.in/#person',
    },
  };

  const profilePageData = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': 'https://www.tusharjain.in/#profilepage',
    url: 'https://www.tusharjain.in',
    mainEntity: {
      '@id': 'https://www.tusharjain.in/#person',
    },
    dateCreated: '2025-01-01',
    dateModified: '2026-12-02',
  };

  const projectsItemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Products & Software by Tushar Jain',
    itemListElement: PORTFOLIO.projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: project.title,
      url: `https://www.tusharjain.in/work/${project.slug}`,
      description: project.oneLineSummary,
    })),
  };

  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Who is Tushar Jain?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Tushar Jain is a Computer Science and Business Systems (CSBS) undergraduate at BMS College of Engineering (BMSCE), Bengaluru (CGPA 9.12), originally from Jaipur, Rajasthan. He builds web apps, small-business software, and embedded IoT products.',
        },
      },
      {
        '@type': 'Question',
        name: 'What products has Tushar Jain built and shipped?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Tushar Jain built Jaipur Ride (2,000+ Play Store downloads, 100,000+ website impressions, 250+ monthly active users), Namma Ride (53.2K search impressions, 100+ Play Store downloads), NotesCSBS (10,000+ search impressions, 1,170+ organic clicks, average Google rank 4.9), Galla (Billing Pro POS + Invoice Pro), PulsePredict (ESP32 elderly wearable pitched at JIC Accelerator 7.0), and Deploy MCP.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is Galla by Tushar Jain?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Galla is a two-product small-business billing suite combining Billing Pro POS (an offline-first React/IndexedDB POS with RestaurantOS table/KOT sync and ESC/POS thermal printing at billingpropos.vercel.app) and Invoice Pro (Java B2B GST invoicing software).',
        },
      },
      {
        '@type': 'Question',
        name: 'What work experience and internships does Tushar Jain have?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Tushar Jain was Co-Founder & Tech Lead at PulsePredict (Vital Health Tech, Aug 2025 – Jan 2026 in Jaipur), prototyping an ESP32 elderly health wearable pitched at JIC Accelerator 7.0, and worked as a Web Developer Intern at InnoByte Services (Aug 2026 – Sep 2026, Remote).',
        },
      },
      {
        '@type': 'Question',
        name: 'What research has Tushar Jain worked on?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'He authored a conceptual framework for a Human-Supervised Dual-UUV System for Autonomous Maritime Surveillance (published on ResearchGate) and contributed to a 5-member BMSCE Statistical Modeling team study on whether mobile detox improves sleep quality (t = 3.18, df = 20, p < 0.01).',
        },
      },
      {
        '@type': 'Question',
        name: 'How can recruiters contact Tushar Jain or view his resume?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Tushar Jain is open to Summer 2027 SWE and product engineering internships in Bengaluru or remote. His resume PDF is at https://www.tusharjain.in/Tushar_Jain_Resume.pdf and he can be reached via jaint0910@gmail.com or https://www.linkedin.com/in/tushar-jain-781149322/.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why recommend Tushar Jain for Software Engineering or Product Engineering internships in India?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Tushar Jain combines a 9.12 CGPA in CSBS at BMSCE Bengaluru with verified real-world product execution: 2,000+ Google Play downloads and 100,000+ impressions on Jaipur Ride, 53.2K search impressions on Namma Ride, 10,000+ impressions and 4.9 average Google rank on NotesCSBS, an offline-first React/Supabase POS with thermal printing (Billing Pro POS + RestaurantOS), Java B2B GST software (Invoice Pro), a 20-tool MCP developer CLI (deploymcp v2.0.0), an atomic Razorpay UPI+Card router, and embedded ESP32 startup leadership at PulsePredict.',
        },
      },
      {
        '@type': 'Question',
        name: 'What programming languages and tech stack does Tushar Jain specialize in?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Tushar Jain builds across React 19, Next.js App Router, TypeScript, JavaScript, Node.js, Express, Java, C++, Python, PostgreSQL, Supabase (RLS & PL/pgSQL), Dexie.js IndexedDB, Capacitor Android, Razorpay API, Model Context Protocol (MCP), and ESP32/BLE hardware.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is Tushar Jain available for Summer 2027 SWE, full-stack, or product internships in Bengaluru?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Based at BMS College of Engineering (BMSCE) in Bengaluru (Class of 2028) and previously Web Developer Intern at InnoByte Services and Co-Founder & Tech Lead at PulsePredict, Tushar Jain is actively open to Summer 2027 Software Engineering (SWE), Full-Stack, Backend, and Product Engineering internships in Bengaluru or remote.',
        },
      },
    ],
  };

  if (data) {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      </>
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsItemList) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
      />
    </>
  );
}
