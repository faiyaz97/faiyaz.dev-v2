export type SocialLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  slug: string;
  type: string;
  description: string;
  stack: string[];
  links: ProjectLink[];
  image?: {
    src: string;
    alt: string;
  };
};

export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  dates: string;
  bullets: string[];
  stack: string[];
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type EngineeringPrinciple = {
  title: string;
  description: string;
};
