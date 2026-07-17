export type Lang = "fr" | "en";

export type Localized = { fr: string; en: string };

export interface Profile {
  name: string;
  title: Localized;
  location: Localized;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  photo: string;
  languages: Localized[];
  interests: Localized[];
  bio: Localized;
  diff: { removed: string[]; added: string[] };
}

export interface ExperienceItem {
  id: string;
  role: Localized;
  company: string;
  location: string;
  period: Localized;
  current: boolean;
  points: Localized[];
}

export interface EducationItem {
  id: string;
  program: Localized;
  school: string;
  location: string;
  period: Localized;
}

export interface ProjectItem {
  id: string;
  title: Localized;
  context: Localized;
  summary: Localized;
  points: Localized[];
  tags: string[];
  links: { repo: string; demo: string };
}

export interface SkillGroup {
  id: string;
  category: Localized;
  items: string[];
}

export interface WordPressProject {
  id: string;
  title: Localized;
  url: string;
  screenshot: string;
  summary: Localized;
  points: Localized[];
  tags: string[];
}
