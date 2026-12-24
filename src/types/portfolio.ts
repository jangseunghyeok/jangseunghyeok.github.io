export interface MetricItem {
  label: string;
  value: string;
  countTo?: number;
  suffix?: string;
  sublabel?: string;
}

export interface ApproachItem {
  title: string;
  description: string;
  tags: string[];
}

export interface PublishedApp {
  id: string;
  name: string;
  category: string;
  summary: string;
  platforms: ('iOS' | 'Android')[];
  status: string;
  iconText: string;
  iconBgClass: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  projectAnchorId?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  company: string;
  period: string;
  role: string;
  team?: string;
  summary: string;
  techStack: string[];
  highlights: string[];
  details: {
    heading: string;
    items: string[];
  }[];
  impact?: string[];
  links?: {
    label: string;
    url: string;
  }[];
}

export interface CareerItem {
  company: string;
  role: string;
  period: string;
  summary: string;
  projectIds: string[];
}

export interface DeepDiveItem {
  id: string;
  category: string;
  title: string;
  projectName: string;
  problem: string;
  analysis: string;
  solution: string;
  result: string;
  tags: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface PortfolioData {
  profile: {
    name: string;
    englishName: string;
    role: string;
    headline: string;
    bio: string;
    location: string;
    email: string;
    githubUrl: string;
    blogUrl?: string;
    resumeUpdatedAt: string;
  };
  metrics: MetricItem[];
  approaches: ApproachItem[];
  publishedApps: PublishedApp[];
  careers: CareerItem[];
  projects: ProjectItem[];
  deepDives: DeepDiveItem[];
  skills: SkillCategory[];
}

