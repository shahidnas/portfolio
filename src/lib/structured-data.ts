import { siteConfig, socialLinks } from '@/config/site';
import { absoluteUrl } from '@/lib/utils';
import type { BlogPost } from '@/types';

/** JSON-LD: the person behind the portfolio. */
export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.author.name,
    jobTitle: siteConfig.author.title,
    email: siteConfig.author.email,
    telephone: siteConfig.author.phone,
    url: siteConfig.url,
    image: absoluteUrl(siteConfig.author.avatar),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Asansol',
      addressCountry: 'IN',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Asansol Engineering College',
    },
    knowsAbout: [
      'Full Stack Development',
      'Next.js',
      'React',
      'Node.js',
      'Artificial Intelligence',
      'Generative AI',
      'Mobile App Development',
    ],
    sameAs: [
      socialLinks.linkedin,
      socialLinks.github,
      socialLinks.upwork,
      socialLinks.twitter,
    ],
  };
}

/** JSON-LD: the website itself. */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: 'en',
    author: { '@type': 'Person', name: siteConfig.author.name },
  };
}

/** JSON-LD: professional services offered. */
export function professionalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${siteConfig.author.name} — Software Development Services`,
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.author.email,
    telephone: siteConfig.author.phone,
    areaServed: 'Worldwide',
    priceRange: '$$',
    provider: { '@type': 'Person', name: siteConfig.author.name },
  };
}

/** JSON-LD: a single blog post (Article). */
export function articleSchema(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: absoluteUrl(post.cover),
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Person', name: siteConfig.author.name },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(`/blog/${post.slug}`),
    },
    keywords: post.tags.join(', '),
    articleSection: post.category,
  };
}

/** JSON-LD: breadcrumb trail. */
export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}
