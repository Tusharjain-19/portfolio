
export interface ProductProject {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  oneLineSummary: string;
  ideaOrigin: string; // Brief context on why this was built
  problemStatement: string | string[];
  solutionOverview: string | string[];
  hardestTechnicalChallenge: string; // The "meat" of the engineering work
  learnings: string[]; // Bullet points
  techStack: string[];
  metric?: string;
  imageUrl?: string;
  detailImageUrl?: string;
  videoUrl?: string;
  proofLinks?: {
    github?: string;
    demo?: string;
    linkedin?: string;
    playStore?: string;
  };
}

export interface ResearchProject {
  id: string;
  slug: string;
  title: string;
  researchType: string; // e.g., "Conceptual Systems Design"
  authorRole?: string;
  problemContext: string;
  systemArchitectureSummary: string;
  coreTechnicalAreas: string[];
  keyContributions: string[]; // Distinct theoretical contributions
  limitationsAndEthics: string; // Crucial for honesty
  learnings: string[];
  paperLink?: string; // Path to PDF
  researchGateLink?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  verifyUrl: string;
  verifyCode: string;
  skillsGained?: string[];
}

export interface Hackathon {
  title: string;
  project: string;
  achievement: string;
  description?: string;
  imageUrl?: string;
  certificateUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  link: string;
  linkLabel: string;
  isExternal?: boolean;
}

export interface PortfolioData {
  profile: {
    name: string;
    role: string;
    bio: string;
    socials: {
      email: string;
      linkedin: string;
      github: string;
      twitter?: string;
    };
    resumeLink: string;
  };
  education: {
    degree: string;
    college: string;
    year: string;
    graduation: string;
  };
  experience: ExperienceItem[];
  research: ResearchProject[];
  projects: ProductProject[];
  skills: string[];
  skillsGrouped: Record<string, string[]>;
  certifications: Certification[];
  hackathons: Hackathon[];
}
