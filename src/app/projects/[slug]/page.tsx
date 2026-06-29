import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Lock,
  Briefcase,
  Building2,
  Calendar,
  Target,
  Lightbulb,
  Layers,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/shared/reveal';
import { JsonLd } from '@/components/shared/json-ld';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema } from '@/lib/structured-data';
import { cn } from '@/lib/utils';
import {
  getProjectBySlug,
  getProjectSlugs,
  projects,
} from '@/data/projects';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return buildMetadata({ title: 'Project Not Found' });

  return buildMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
    image: project.image,
    keywords: [...project.tags, ...project.techStack],
  });
}

function MetaItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Briefcase;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-border bg-card/40 p-4 backdrop-blur">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <p className="truncate text-sm font-semibold">{value}</p>
      </div>
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const cs = project.caseStudy;
  const related = projects
    .filter(
      (p) =>
        p.slug !== project.slug &&
        p.categories.some((c) => project.categories.includes(c)),
    )
    .slice(0, 3);

  return (
    <article className="pt-28">
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Work', url: '/#projects' },
          { name: project.title, url: `/projects/${project.slug}` },
        ])}
      />

      {/* Hero */}
      <header className="container">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to all work
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2">
              {project.categories.map((cat) => (
                <Badge key={cat} variant="secondary">
                  {cat}
                </Badge>
              ))}
              {project.confidential ? (
                <Badge variant="nda">
                  <Lock className="size-3" />
                  NDA Protected
                </Badge>
              ) : (
                <Badge variant="success">Live Project</Badge>
              )}
            </div>
            <h1 className="mt-5 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {project.url ? (
                <Button asChild variant="gradient" size="lg">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Live Site
                    <ExternalLink className="size-4" />
                  </a>
                </Button>
              ) : (
                <Button variant="outline" size="lg" disabled>
                  <Lock className="size-4" />
                  Confidential — Under NDA
                </Button>
              )}
              <Button asChild variant="outline" size="lg">
                <Link href="/#contact">
                  Start a similar project
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="gradient-border overflow-hidden rounded-3xl">
              <div className="relative aspect-[16/11] overflow-hidden rounded-3xl">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div
                  className={cn(
                    'absolute inset-0 bg-gradient-to-tr opacity-30 mix-blend-overlay',
                    project.accent,
                  )}
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Meta grid */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <MetaItem icon={Building2} label="Industry" value={project.industry} />
          <MetaItem icon={Briefcase} label="Role" value={project.role} />
          <MetaItem icon={Calendar} label="Year" value={project.year} />
          <MetaItem
            icon={Layers}
            label="Tech"
            value={`${project.techStack.length} technologies`}
          />
        </div>
      </header>

      {/* Case study body */}
      {cs && (
        <div className="container mt-20 grid gap-16 lg:grid-cols-[0.62fr_0.38fr]">
          <div className="space-y-14">
            {/* Overview */}
            <Reveal>
              <p className="text-pretty text-xl font-medium leading-relaxed">
                {cs.overview}
              </p>
            </Reveal>

            {/* Problem */}
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-500">
                  <Target className="size-5" />
                </span>
                <h2 className="text-2xl font-bold tracking-tight">
                  The Problem
                </h2>
              </div>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                {cs.problem}
              </p>
            </Reveal>

            {/* Solution */}
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                  <Lightbulb className="size-5" />
                </span>
                <h2 className="text-2xl font-bold tracking-tight">
                  The Solution
                </h2>
              </div>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                {cs.solution}
              </p>
            </Reveal>

            {/* Architecture */}
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Layers className="size-5" />
                </span>
                <h2 className="text-2xl font-bold tracking-tight">
                  Architecture
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {cs.architecture.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card/40 p-4 text-sm leading-relaxed text-muted-foreground backdrop-blur"
                  >
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Challenges */}
            <Reveal>
              <h2 className="text-2xl font-bold tracking-tight">
                Challenges & How I Solved Them
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {cs.challenges.map((challenge) => (
                  <div
                    key={challenge.title}
                    className="rounded-2xl border border-border bg-card/40 p-5 backdrop-blur"
                  >
                    <h3 className="font-semibold">{challenge.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {challenge.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Features */}
            <Reveal>
              <h2 className="text-2xl font-bold tracking-tight">Key Features</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Sticky sidebar */}
          <aside className="lg:sticky lg:top-28 lg:h-fit lg:space-y-8">
            {/* Results */}
            <Reveal>
              <div className="rounded-3xl border border-border bg-card/40 p-6 backdrop-blur">
                <div className="mb-5 flex items-center gap-2 text-primary">
                  <TrendingUp className="size-5" />
                  <h3 className="text-lg font-bold">Results</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {cs.results.map((result) => (
                    <div key={result.label}>
                      <p className="font-display text-2xl font-bold text-gradient-primary">
                        {result.value}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {result.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Technologies */}
            <Reveal>
              <div className="rounded-3xl border border-border bg-card/40 p-6 backdrop-blur">
                <h3 className="mb-4 text-lg font-bold">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {cs.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* CTA */}
            <Reveal>
              <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-fuchsia-500/5 p-6">
                <h3 className="text-lg font-bold">
                  Have a project like this?
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Let's discuss how I can help you build it — on time and to a
                  premium standard.
                </p>
                <Button asChild variant="gradient" className="mt-4 w-full">
                  <Link href="/#contact">
                    Get in touch
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </aside>
        </div>
      )}

      {/* Related projects */}
      {related.length > 0 && (
        <section className="container mt-24 border-t border-border pt-16">
          <h2 className="text-2xl font-bold tracking-tight">More work</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/projects/${rel.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={rel.image}
                    alt={rel.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs text-muted-foreground">
                    {rel.industry}
                  </p>
                  <h3 className="mt-1 font-semibold">{rel.title}</h3>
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
