/**
 * Single source of truth for global site metadata, identity and navigation.
 * Consumed by SEO, layout, navbar, footer and structured-data builders.
 */

export const siteConfig = {
  name: 'Ashraf Jamil',
  title: 'Ashraf Jamil — Senior Full Stack Developer & AI Engineer',
  shortName: 'Ashraf Jamil',
  description:
    'Ashraf Jamil is a Senior Full Stack Developer, AI Engineer and Mobile App Developer with 10+ years of experience building enterprise web apps, SaaS platforms, AI products and high-performance mobile applications for clients worldwide.',
  tagline: 'I build enterprise-grade web, AI & mobile products that scale.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ashrafjamil.dev',
  ogImage: '/opengraph-image',
  locale: 'en_US',
  keywords: [
    'Ashraf Jamil',
    'Full Stack Developer',
    'AI Engineer',
    'Next.js Developer',
    'React Developer',
    'Node.js Developer',
    'Mobile App Developer',
    'React Native',
    'Flutter',
    'SaaS Development',
    'Enterprise Web Applications',
    'Generative AI',
    'LLM',
    'RAG',
    'Upwork Developer',
    'Hire Full Stack Developer',
  ],
  author: {
    name: 'Ashraf Jamil',
    title: 'Senior Full Stack Developer | AI Engineer | Mobile App Developer',
    email: 'codedecode97@gmail.com',
    phone: '+91 9749478467',
    location: 'Asansol, India',
    experience: '10+ Years',
    qualification: 'B.Tech, Asansol Engineering College',
    avatar: '/images/ashraf-jamil.svg',
    resume: '/ashraf-jamil-resume.pdf',
  },
} as const;

export const socialLinks = {
  email: 'mailto:codedecode97@gmail.com',
  phone: 'tel:+919749478467',
  linkedin: 'https://www.linkedin.com/in/ashraf-jamil',
  github: 'https://github.com/ashraf-jamil',
  upwork: 'https://www.upwork.com/freelancers/ashrafjamil',
  twitter: 'https://twitter.com/ashrafjamil',
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/#projects' },
  { label: 'Process', href: '/#process' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: 'Explore',
    items: [
      { label: 'About', href: '/#about' },
      { label: 'Skills', href: '/#skills' },
      { label: 'Services', href: '/#services' },
      { label: 'Work', href: '/#projects' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { label: 'Case Studies', href: '/#projects' },
      { label: 'Blog', href: '/blog' },
      { label: 'Testimonials', href: '/#testimonials' },
      { label: 'Process', href: '/#process' },
    ],
  },
  {
    title: 'Connect',
    items: [
      { label: 'Contact', href: '/#contact' },
      { label: 'LinkedIn', href: socialLinks.linkedin },
      { label: 'GitHub', href: socialLinks.github },
      { label: 'Upwork', href: socialLinks.upwork },
    ],
  },
];

export type SiteConfig = typeof siteConfig;
