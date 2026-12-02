import type { IconType } from "react-icons";

export interface SocialLink {
  label: string;
  url: string;
  icon: IconType;
}

export interface Experience {
  company: string;
  companyFull: string;
  role: string;
  location: string;
  /** ISO month, e.g. "2024-09". */
  start: string;
  /** ISO month, or undefined for the current role. */
  end?: string;
  logo: string;
  /** Titles held at this company, oldest first, when promoted (last = current `role`). */
  progression?: string[];
  /** Achievements. Supports **bold** for key numbers. */
  highlights: string[];
  stack: string[];
}

export interface Achievement {
  title: string;
  description: string;
  /** Year or issuer, shown after the title. */
  meta: string;
}

export interface Education {
  institute: string;
  degree: string;
  period: string;
  location?: string;
  grade?: string;
  logo: string;
  focus: string[];
}

export interface SkillGroup {
  title: string;
  caption: string;
  skills: string[];
  /** Spotlighted (full-width) group. */
  featured?: boolean;
}

export interface ImpactStat {
  value: string;
  label: string;
}

export interface Project {
  /** URL slug, used for /projects/:slug. */
  slug: string;
  title: string;
  year: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  logo: string;
  /** Animated demo (lazy-loaded on the detail page). */
  demo: string;
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
}

export interface BlogPost {
  title: string;
  link: string;
  pubDate: string;
  categories: string[];
}
