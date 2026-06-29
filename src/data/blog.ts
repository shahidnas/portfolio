import type { BlogPost } from '@/types';

/**
 * Sample technical articles demonstrating thought leadership across
 * Next.js, React, AI, Cloud and Performance.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: 'building-blazing-fast-apps-with-nextjs-app-router',
    title: 'Building Blazing-Fast Apps with the Next.js App Router',
    excerpt:
      'A practical guide to React Server Components, streaming and caching in the Next.js App Router — and how to use them to hit 95+ Lighthouse scores.',
    category: 'Next.js',
    date: '2026-01-18',
    readingTime: 8,
    cover: '/images/blog/nextjs-app-router.svg',
    tags: ['Next.js', 'App Router', 'RSC', 'Performance'],
    author: 'Ashraf Jamil',
    featured: true,
    content: [
      {
        heading: 'Why the App Router changes everything',
        paragraphs: [
          'The Next.js App Router represents the biggest shift in how we build React applications since hooks. By making React Server Components the default, it lets us ship dramatically less JavaScript to the browser while keeping the developer experience we love.',
          'In this article I will walk through the mental model I use to architect fast, maintainable App Router applications — the same approach behind several 95+ Lighthouse production builds.',
        ],
      },
      {
        heading: 'Server Components by default',
        paragraphs: [
          'The first rule: keep components on the server unless they genuinely need interactivity. A component only needs "use client" when it uses state, effects, event handlers or browser APIs.',
          'This single discipline is the biggest performance lever you have. Every component you keep on the server is JavaScript the browser never downloads, parses or executes.',
        ],
        code: {
          language: 'tsx',
          content:
            "// app/page.tsx — a Server Component (no 'use client')\nexport default async function Page() {\n  const projects = await getProjects(); // runs on the server\n  return <ProjectGrid projects={projects} />;\n}",
        },
      },
      {
        heading: 'Streaming with Suspense',
        paragraphs: [
          'Streaming lets you send HTML to the browser progressively, so users see content as soon as it is ready instead of waiting for the slowest data fetch.',
          'Wrap slow sections in Suspense with a meaningful fallback and the App Router handles the rest.',
        ],
        bullets: [
          'Use loading.tsx for route-level streaming skeletons',
          'Wrap independent slow sections in their own Suspense boundary',
          'Always provide a skeleton that matches the final layout to avoid layout shift',
        ],
      },
      {
        heading: 'Caching that just works',
        paragraphs: [
          'The App Router gives you fine-grained control over caching — from full static generation to per-request revalidation. Understand the four caches (request memoization, data cache, full route cache and router cache) and you will never fight the framework again.',
          'My rule of thumb: cache aggressively, revalidate intentionally, and reach for dynamic rendering only when you truly need per-request data.',
        ],
      },
      {
        heading: 'The takeaway',
        paragraphs: [
          'The App Router rewards a server-first mindset. Keep components on the server, stream what is slow, and cache deliberately. Do that, and 95+ Lighthouse scores stop being a goal and start being the default.',
        ],
      },
    ],
  },
  {
    slug: 'production-rag-systems-that-actually-work',
    title: 'Production RAG Systems That Actually Work',
    excerpt:
      'Retrieval-augmented generation is easy to demo and hard to ship. Here is the architecture I use to build accurate, grounded, hallucination-resistant AI in production.',
    category: 'AI',
    date: '2026-01-10',
    readingTime: 10,
    cover: '/images/blog/rag-systems.svg',
    tags: ['AI', 'RAG', 'LLM', 'LangChain'],
    author: 'Ashraf Jamil',
    featured: true,
    content: [
      {
        heading: 'The gap between demo and production',
        paragraphs: [
          'Anyone can wire up a vector store and an LLM to answer questions over documents. Making it accurate, fast and trustworthy enough for real users — especially in regulated domains like insurance and healthcare — is a different challenge entirely.',
          'After shipping several production RAG systems, these are the principles that consistently separate the toys from the tools.',
        ],
      },
      {
        heading: 'Retrieval quality is everything',
        paragraphs: [
          'Your generation can only be as good as your retrieval. If the right context never reaches the model, no amount of prompt engineering will save you.',
        ],
        bullets: [
          'Chunk by semantic boundaries, not arbitrary token counts',
          'Add metadata to every chunk for filtering and citation',
          'Use hybrid search (dense + keyword) for the best recall',
          'Re-rank retrieved chunks before sending them to the model',
        ],
      },
      {
        heading: 'Ground every answer',
        paragraphs: [
          'To fight hallucination, force the model to answer only from retrieved context and to cite its sources. If the context does not contain the answer, the correct response is "I do not have that information" — not a confident guess.',
        ],
        code: {
          language: 'text',
          content:
            'Answer the question using ONLY the context below.\nCite the source for every claim as [n].\nIf the context does not contain the answer, say you do not know.\n\nContext:\n{context}\n\nQuestion: {question}',
        },
      },
      {
        heading: 'Evaluate continuously',
        paragraphs: [
          'You cannot improve what you do not measure. Build an evaluation set of real questions with known-good answers, and track accuracy, groundedness and latency on every change.',
          'This is what lets you ship with confidence and catch regressions before your users do.',
        ],
      },
      {
        heading: 'The takeaway',
        paragraphs: [
          'Production RAG is an engineering discipline, not a prompt trick. Invest in retrieval quality, enforce grounding, and measure relentlessly — that is how you build AI people actually trust.',
        ],
      },
    ],
  },
  {
    slug: 'react-performance-patterns-for-2026',
    title: 'React Performance Patterns for 2026',
    excerpt:
      'Modern React gives us powerful tools to build fast UIs. Here are the patterns I reach for to keep interfaces buttery-smooth at scale.',
    category: 'React',
    date: '2025-12-28',
    readingTime: 7,
    cover: '/images/blog/react-performance.svg',
    tags: ['React', 'Performance', 'Optimization'],
    author: 'Ashraf Jamil',
    content: [
      {
        heading: 'Measure first, optimise second',
        paragraphs: [
          'Premature optimisation wastes time and adds complexity. Always profile with the React DevTools and the Performance tab before you change anything — the bottleneck is rarely where you expect.',
        ],
      },
      {
        heading: 'Render less, not faster',
        paragraphs: [
          'The fastest render is the one that never happens. Most React performance work is really about preventing unnecessary re-renders.',
        ],
        bullets: [
          'Co-locate state so it only re-renders what it must',
          'Lift expensive computation out with useMemo where it counts',
          'Split large components so updates stay local',
          'Virtualise long lists instead of rendering thousands of nodes',
        ],
      },
      {
        heading: 'Lean on the platform',
        paragraphs: [
          'Server Components, code-splitting and lazy loading let you ship less JavaScript up front. Combine them with optimistic UI and transitions to keep interactions feeling instant even when work is happening in the background.',
        ],
      },
      {
        heading: 'The takeaway',
        paragraphs: [
          'Fast React is mostly about doing less: less JavaScript, fewer renders, smaller payloads. Measure, then remove work — that is the whole game.',
        ],
      },
    ],
  },
  {
    slug: 'cloud-native-deployments-with-confidence',
    title: 'Cloud-Native Deployments with Confidence',
    excerpt:
      'Shipping to the cloud should be boring. Here is how I set up CI/CD, containers and monitoring so deployments are safe, repeatable and stress-free.',
    category: 'Cloud',
    date: '2025-12-15',
    readingTime: 9,
    cover: '/images/blog/cloud-native.svg',
    tags: ['Cloud', 'DevOps', 'CI/CD', 'Docker'],
    author: 'Ashraf Jamil',
    content: [
      {
        heading: 'Make deployment boring',
        paragraphs: [
          'The best deployments are the ones nobody notices. That calm comes from automation, repeatability and good observability — not heroics at 2am.',
        ],
      },
      {
        heading: 'A solid CI/CD baseline',
        paragraphs: [
          'Every project should have an automated pipeline that lints, type-checks, tests and builds on every push, then deploys on merge. This catches problems early and removes human error from releases.',
        ],
        bullets: [
          'Run lint, type-check and tests on every pull request',
          'Build immutable container images tagged by commit',
          'Deploy with zero-downtime strategies (blue-green or rolling)',
          'Keep secrets out of code — use a managed secret store',
        ],
      },
      {
        heading: 'Observe everything',
        paragraphs: [
          'You cannot fix what you cannot see. Structured logging, metrics and alerting turn production from a black box into a system you understand and trust.',
        ],
      },
      {
        heading: 'The takeaway',
        paragraphs: [
          'Invest in automation and observability up front and deployment becomes a non-event — exactly what you want when real users depend on your software.',
        ],
      },
    ],
  },
  {
    slug: 'hitting-95-plus-lighthouse-every-time',
    title: 'Hitting 95+ Lighthouse Scores Every Time',
    excerpt:
      'A repeatable checklist for world-class web performance — covering Core Web Vitals, images, fonts and JavaScript budgets.',
    category: 'Performance',
    date: '2025-12-02',
    readingTime: 6,
    cover: '/images/blog/lighthouse.svg',
    tags: ['Performance', 'Core Web Vitals', 'SEO'],
    author: 'Ashraf Jamil',
    content: [
      {
        heading: 'Performance is a feature',
        paragraphs: [
          'Speed is not a nice-to-have — it directly affects conversions, SEO and how premium your product feels. Treat it as a first-class requirement from day one.',
        ],
      },
      {
        heading: 'The Core Web Vitals checklist',
        paragraphs: [
          'Most performance wins come from a handful of high-leverage fixes. Here is the checklist I run on every build.',
        ],
        bullets: [
          'Optimise and lazy-load images; serve AVIF/WebP at the right size',
          'Self-host fonts with font-display: swap and preloading',
          'Eliminate layout shift by reserving space for media',
          'Keep the main thread free — defer non-critical JavaScript',
          'Ship a tight JavaScript budget with code-splitting',
        ],
      },
      {
        heading: 'Automate the guardrails',
        paragraphs: [
          'Add Lighthouse CI to your pipeline so performance regressions fail the build. Guardrails keep scores high long after launch, even as the team ships new features.',
        ],
      },
      {
        heading: 'The takeaway',
        paragraphs: [
          'World-class performance is repeatable, not magical. Follow the checklist, automate the guardrails, and 95+ becomes your baseline rather than your ceiling.',
        ],
      },
    ],
  },
];

export const featuredPosts = blogPosts.filter((post) => post.featured);

export const blogCategories = [
  'All',
  'Next.js',
  'React',
  'AI',
  'Cloud',
  'Performance',
] as const;

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getPostSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}
