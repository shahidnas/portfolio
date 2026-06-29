import type { IconType } from 'react-icons';
import type { LucideIcon } from 'lucide-react';

/** A polymorphic icon — either a Lucide or React-Icons component. */
export type IconComponent = LucideIcon | IconType;

/* ───────────────────────── Skills ───────────────────────── */

export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Cloud'
  | 'Mobile'
  | 'AI'
  | 'Data Engineering';

export interface Skill {
  name: string;
  /** Proficiency 0–100 used by the animated progress bars. */
  level: number;
  /** react-icons identifier, e.g. "SiReact" — resolved at render time. */
  icon: string;
  category: SkillCategory;
}

export interface SkillGroup {
  category: SkillCategory;
  description: string;
  skills: Skill[];
}

/* ───────────────────────── Services ───────────────────────── */

export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  /** A featured service gets a larger, highlighted card. */
  featured?: boolean;
}

/* ───────────────────────── Projects ───────────────────────── */

export type ProjectCategory =
  | 'Web'
  | 'Mobile'
  | 'AI'
  | 'Enterprise'
  | 'Healthcare'
  | 'Insurance'
  | 'Travel'
  | 'Real Estate'
  | 'Blockchain'
  | 'Marketplace';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Short tagline shown on the card. */
  tagline: string;
  description: string;
  categories: ProjectCategory[];
  /** Public sites get a live URL; NDA projects do not. */
  url?: string;
  /** Confidential projects are protected by an NDA badge and hide source/links. */
  confidential?: boolean;
  /** Highlighted on the home grid. */
  featured?: boolean;
  industry: string;
  role: string;
  year: string;
  techStack: string[];
  features: string[];
  tags: string[];
  image: string;
  /** Accent gradient used for the card / hero (Tailwind classes). */
  accent: string;
  /** Optional deep-dive case study. */
  caseStudy?: CaseStudy;
}

export interface CaseStudy {
  overview: string;
  problem: string;
  solution: string;
  architecture: string[];
  challenges: { title: string; detail: string }[];
  results: ProjectMetric[];
  technologies: string[];
  gallery?: string[];
}

/* ───────────────────────── Testimonials ───────────────────────── */

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
  /** Country flag emoji to reinforce international reach. */
  country: string;
}

/* ───────────────────────── Process ───────────────────────── */

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
}

/* ───────────────────────── Value props ───────────────────────── */

export interface ValueProp {
  title: string;
  description: string;
  icon: string;
}

/* ───────────────────────── Stats ───────────────────────── */

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

/* ───────────────────────── Timeline ───────────────────────── */

export interface TimelineEntry {
  year: string;
  title: string;
  organization: string;
  description: string;
  type: 'work' | 'education' | 'milestone';
}

/* ───────────────────────── Blog ───────────────────────── */

export type BlogCategory =
  | 'Next.js'
  | 'React'
  | 'AI'
  | 'Cloud'
  | 'Performance';

export interface BlogSection {
  heading: string;
  /** Paragraphs of body copy. */
  paragraphs: string[];
  /** Optional bullet list rendered after the paragraphs. */
  bullets?: string[];
  /** Optional code block. */
  code?: { language: string; content: string };
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string;
  readingTime: number;
  cover: string;
  tags: string[];
  author: string;
  content: BlogSection[];
  featured?: boolean;
}
