export type ProjectCategory = "app" | "react" | "wp" | "php";

export type Stat = {
  value: string;
  label: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  dates: string;
  current?: boolean;
  tech?: string;
  description?: string;
};

export type Project = {
  name: string;
  category: ProjectCategory;
  categoryLabel: string;
  url: string;
  image: string;
  whatIDid: string[];
};

export type Service = {
  title: string;
  text: string;
  tech: string;
};

export type CaseStudy = {
  name: string;
  kind: string;
  url: string;
  image: string;
  need: string;
  built: string[];
  result: string;
  stack: string[];
};

export type Review = {
  quote: string;
  name: string;
  role: string;
};

export type Portfolio = {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  cv: string;
  intro: string;
  introText: string;
  stack: string[];
  stats: Stat[];
  experience: ExperienceItem[];
  projects: Project[];
  services: Service[];
  caseStudies: CaseStudy[];
  reviews: Review[];
};
