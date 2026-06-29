import dynamic from 'next/dynamic';
import { buildMetadata } from '@/lib/seo';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Skills } from '@/components/sections/skills';
import { Services } from '@/components/sections/services';

export const metadata = buildMetadata({ path: '/' });

/**
 * Below-the-fold sections are code-split via dynamic imports. They remain
 * server-rendered (SSR on) for SEO, while their client JS loads on demand —
 * trimming the initial bundle and lifting Lighthouse performance.
 */
const Projects = dynamic(() =>
  import('@/components/sections/projects').then((m) => m.Projects),
);
const WhyChooseMe = dynamic(() =>
  import('@/components/sections/why-choose-me').then((m) => m.WhyChooseMe),
);
const Process = dynamic(() =>
  import('@/components/sections/process').then((m) => m.Process),
);
const Testimonials = dynamic(() =>
  import('@/components/sections/testimonials').then((m) => m.Testimonials),
);
const BlogPreview = dynamic(() =>
  import('@/components/sections/blog-preview').then((m) => m.BlogPreview),
);
const Contact = dynamic(() =>
  import('@/components/sections/contact').then((m) => m.Contact),
);

/**
 * Home page — every section composed in deliberate narrative order:
 * hook → credibility → capability → proof → process → trust → convert.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Services />
      <Projects />
      <WhyChooseMe />
      <Process />
      <Testimonials />
      <BlogPreview />
      <Contact />
    </>
  );
}
