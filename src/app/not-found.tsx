import Link from 'next/link';
import { Home, ArrowLeft, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: '404 — Page Not Found',
  noIndex: true,
});

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-hero-glow" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-40" />

      <div className="mx-auto max-w-xl text-center">
        <p className="font-display text-[8rem] font-bold leading-none text-gradient-primary sm:text-[11rem]">
          404
        </p>
        <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          This page wandered off.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-pretty text-muted-foreground">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild variant="gradient" size="lg">
            <Link href="/">
              <Home className="size-4" />
              Back home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/#projects">
              <Compass className="size-4" />
              Explore my work
            </Link>
          </Button>
        </div>
        <Link
          href="/blog"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Or read the blog
        </Link>
      </div>
    </main>
  );
}
