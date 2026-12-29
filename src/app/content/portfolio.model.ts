export interface Stat {
  value: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  role: string;
  title: string;
  summary: string;
  highlights: string[];
  tags: string[];
  image: { src: string; alt: string };
  link?: ProjectLink;
}

export interface Job {
  period: string;
  title: string;
  place: string;
  summary: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Portfolio {
  role: string;
  intro: string;
  stats: Stat[];
  projects: Project[];
  jobs: Job[];
  skills: SkillGroup[];
  contactNote: string;
}
