import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { absoluteUrl } from '@/lib/utils';

interface SeoParams {
  title?: string;
  description?: string;
  /** Path relative to the site root, e.g. "/blog/my-post". */
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  keywords?: string[];
  publishedTime?: string;
  noIndex?: boolean;
}

/**
 * Build a complete, consistent Metadata object for any page — OpenGraph,
 * Twitter cards, canonical URL and robots all wired correctly.
 */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = '/',
  image = siteConfig.ogImage,
  type = 'website',
  keywords = [],
  publishedTime,
  noIndex = false,
}: SeoParams = {}): Metadata {
  const resolvedTitle = title
    ? `${title} — ${siteConfig.name}`
    : siteConfig.title;
  const url = absoluteUrl(path);
  const ogImage = image.startsWith('http') ? image : absoluteUrl(image);

  return {
    title: resolvedTitle,
    description,
    keywords: [...siteConfig.keywords, ...keywords],
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    openGraph: {
      type,
      locale: siteConfig.locale,
      url,
      title: resolvedTitle,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: resolvedTitle,
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description,
      images: [ogImage],
      creator: '@ashrafjamil',
    },
  };
}
