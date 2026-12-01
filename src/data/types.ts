export type ProjectCategory =
  | 'Apps'
  | 'Business software'
  | 'Web platforms'
  | 'Hardware'
  | 'AI tools';

export type ProjectStatus = 'On Play Store' | 'Live' | 'Prototype' | 'Archived';

export interface ProjectStat {
  value: string;
  label: string;
  source: string;
}

export interface ProductProject {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  category: ProjectCategory;
  status: ProjectStatus;
  role: string;
  team: string;
  timeline: string;
  oneLineSummary: string;
  cardSummary: string;
  metric?: string;
  stats?: ProjectStat[];
  ideaOrigin: string;
  whoItsFor: string;
  problemStatement: string[];
  solutionOverview: string[];
  howItWorks: string;
  hardestTechnicalChallenge: string;
  resultsSummary: string;
  whatIdDoNext: string;
  learnings: string[];
  techStack: string[];
  imageUrl?: string;
  detailImageUrl?: string;
  videoUrl?: string;
  videoAutoPlay?: boolean;
  videoCaption?: string;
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
  researchType: string;
  authors: string;
  date: string;
  status: string;
  abstract: string;
  findings: string;
  problemContext: string;
  systemArchitectureSummary: string;
  coreTechnicalAreas: string[];
  keyContributions: string[];
  limitationsAndEthics: string;
  learnings: string[];
  paperLink?: string;
  researchGateLink?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  verifyUrl: string;
  verifyCode: string;
  isThirdPartyVerified: boolean;
  skillsGained?: string[];
}

export interface Hackathon {
  title: string;
  project: string;
  issuer: string;
  date: string;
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
  summary: string;
  bullets: string[];
  link: string;
  linkLabel: string;
  isExternal?: boolean;
}

export interface PortfolioData {
  profile: {
    name: string;
    role: string;
    tagline: string;
    availability: string;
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
    period: string;
    cgpa: string;
    courses: string[];
  };
  experience: ExperienceItem[];
  research: ResearchProject[];
  projects: ProductProject[];
  skills: string[];
  skillsGrouped: Record<string, string[]>;
  certifications: Certification[];
  hackathons: Hackathon[];
}
