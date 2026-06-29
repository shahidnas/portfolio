import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { blogPosts } from '@/data';
import { BlogList } from '@/components/sections/blog-list';
import { SectionHeader } from '@/components/shared/section-header';

export const metadata = buildMetadata({
  title: 'Blog',
  description:
    'Articles and insights on Next.js, React, AI, Cloud and web performance by Ashraf Jamil — Senior Full Stack Developer & AI Engineer.',
  path: '/blog',
});

export default function BlogPage() {
  return (
    <div className="pt-32">
      <div className="container">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back home
        </Link>

        <div className="mt-8">
          <SectionHeader
            eyebrow="The Blog"
            title="Insights on building"
            highlight="modern software"
            description="Deep dives on Next.js, React, AI engineering, cloud and performance — distilled from a decade of shipping production products."
          />
        </div>

        <div className="mt-14 pb-24">
          <BlogList posts={blogPosts} />
        </div>
      </div>
    </div>
  );
}
