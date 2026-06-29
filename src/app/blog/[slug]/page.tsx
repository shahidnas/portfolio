import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Clock, Calendar, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/shared/reveal';
import { JsonLd } from '@/components/shared/json-ld';
import { buildMetadata } from '@/lib/seo';
import { articleSchema, breadcrumbSchema } from '@/lib/structured-data';
import { formatDate } from '@/lib/utils';
import { getPostBySlug, getPostSlugs, blogPosts } from '@/data/blog';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return buildMetadata({ title: 'Article Not Found' });

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.cover,
    type: 'article',
    keywords: post.tags,
    publishedTime: post.date,
  });
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 2);

  return (
    <article className="pt-32">
      <JsonLd data={articleSchema(post)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/blog' },
          { name: post.title, url: `/blog/${post.slug}` },
        ])}
      />

      {/* Header */}
      <header className="container max-w-3xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          All articles
        </Link>

        <div className="mt-8">
          <Badge variant="default">{post.category}</Badge>
        </div>
        <h1 className="mt-4 text-balance font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="size-4" />
            {formatDate(post.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-4" />
            {post.readingTime} min read
          </span>
          <span className="flex items-center gap-1.5">
            By <span className="font-medium text-foreground">{post.author}</span>
          </span>
        </div>
      </header>

      {/* Cover */}
      <div className="container mt-10 max-w-4xl">
        <div className="gradient-border overflow-hidden rounded-3xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
            <Image
              src={post.cover}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 56rem"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="container mt-14 max-w-3xl">
        <div className="space-y-12">
          {post.content.map((section, i) => (
            <Reveal key={i} as="section">
              <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((para, j) => (
                  <p
                    key={j}
                    className="text-pretty leading-relaxed text-muted-foreground"
                  >
                    {para}
                  </p>
                ))}
              </div>

              {section.bullets && (
                <ul className="mt-5 space-y-2.5">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {section.code && (
                <pre className="mt-5 overflow-x-auto rounded-2xl border border-border bg-[#0b0b14] p-5 text-sm leading-relaxed">
                  <code className="font-mono text-foreground/90">
                    {section.code.content}
                  </code>
                </pre>
              )}
            </Reveal>
          ))}
        </div>

        {/* Tags */}
        <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-border pt-8">
          <Tag className="size-4 text-muted-foreground" />
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-fuchsia-500/5 p-8 text-center">
          <h3 className="text-2xl font-bold tracking-tight">
            Need help building something like this?
          </h3>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">
            I help teams ship fast, scalable web, mobile and AI products. Let's
            talk about your project.
          </p>
          <Button asChild variant="gradient" size="lg" className="mt-6">
            <Link href="/#contact">
              Hire me
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="container mt-24 max-w-4xl border-t border-border pt-16">
          <h2 className="text-2xl font-bold tracking-tight">Keep reading</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/40"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={rel.cover}
                    alt={rel.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <Badge variant="secondary">{rel.category}</Badge>
                  <h3 className="mt-2 font-semibold transition-colors group-hover:text-primary">
                    {rel.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="h-24" />
    </article>
  );
}
