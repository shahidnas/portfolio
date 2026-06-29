'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/section-header';
import { BlogCard } from './blog-card';
import { Button } from '@/components/ui/button';
import { blogPosts } from '@/data';
import { staggerContainer, viewportOnce } from '@/lib/animations';

export function BlogPreview() {
  const latest = blogPosts.slice(0, 3);

  return (
    <section id="blog" className="section bg-secondary/20">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            align="left"
            eyebrow="From the Blog"
            title="Ideas worth"
            highlight="sharing"
            description="Practical insights from the front lines of modern software development."
            className="max-w-2xl"
          />
          <Button asChild variant="outline" className="shrink-0">
            <Link href="/blog">
              View all articles
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {latest.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
