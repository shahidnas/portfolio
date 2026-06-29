import type { Service } from '@/types';

/**
 * Service catalogue — the offers a client can hire Ashraf for.
 * `icon` values are Lucide identifiers resolved by `@/lib/icons`.
 */
export const services: Service[] = [
  {
    slug: 'custom-website-development',
    title: 'Custom Website Development',
    description:
      'Bespoke, conversion-focused websites engineered for speed, SEO and beautiful, on-brand design.',
    icon: 'Globe',
    features: ['Responsive design', 'SEO foundations', 'CMS integration'],
    featured: true,
  },
  {
    slug: 'enterprise-web-applications',
    title: 'Enterprise Web Applications',
    description:
      'Mission-critical, secure and scalable web platforms with clean, maintainable architecture.',
    icon: 'Building2',
    features: ['Role-based access', 'Audit & logging', 'High availability'],
    featured: true,
  },
  {
    slug: 'saas-development',
    title: 'SaaS Development',
    description:
      'End-to-end multi-tenant SaaS products with billing, dashboards and analytics built in.',
    icon: 'Layers',
    features: ['Multi-tenancy', 'Subscriptions & billing', 'Usage analytics'],
    featured: true,
  },
  {
    slug: 'ai-application-development',
    title: 'AI Application Development',
    description:
      'Generative-AI products that deliver real business value — from copilots to autonomous agents.',
    icon: 'Sparkles',
    features: ['LLM integration', 'RAG pipelines', 'Agentic workflows'],
    featured: true,
  },
  {
    slug: 'chatgpt-integration',
    title: 'ChatGPT Integration',
    description:
      'Embed conversational AI into your product with OpenAI, streaming and tool calling.',
    icon: 'MessageSquareCode',
    features: ['Streaming responses', 'Function calling', 'Context memory'],
  },
  {
    slug: 'genai-products',
    title: 'GenAI Products',
    description:
      'Full generative-AI products: knowledge assistants, content engines and AI dashboards.',
    icon: 'BrainCircuit',
    features: ['Vector search', 'Fine-tuning', 'Guardrails'],
  },
  {
    slug: 'react-development',
    title: 'React Development',
    description:
      'High-performance React interfaces with reusable components and clean state management.',
    icon: 'Atom',
    features: ['Component libraries', 'State management', 'Performance tuning'],
  },
  {
    slug: 'nextjs-development',
    title: 'Next.js Development',
    description:
      'Server-rendered, SEO-friendly Next.js apps with the App Router and edge performance.',
    icon: 'Rocket',
    features: ['App Router & RSC', 'Edge rendering', 'ISR & caching'],
  },
  {
    slug: 'nodejs-development',
    title: 'Node.js Development',
    description:
      'Fast, secure Node.js & Express backends with well-documented, versioned APIs.',
    icon: 'Server',
    features: ['REST & GraphQL', 'Auth & security', 'Queues & workers'],
  },
  {
    slug: 'rest-api-development',
    title: 'REST API Development',
    description:
      'Clean, documented and versioned APIs designed for longevity and easy integration.',
    icon: 'Webhook',
    features: ['OpenAPI docs', 'Rate limiting', 'Versioning'],
  },
  {
    slug: 'crm-development',
    title: 'CRM Development',
    description:
      'Custom CRM platforms that streamline sales pipelines, contacts and reporting.',
    icon: 'Users',
    features: ['Pipeline automation', 'Custom reports', 'Integrations'],
  },
  {
    slug: 'erp-development',
    title: 'ERP Development',
    description:
      'Modular ERP systems unifying inventory, HR, finance and operations in one place.',
    icon: 'Network',
    features: ['Inventory & finance', 'HR modules', 'Workflow automation'],
  },
  {
    slug: 'healthcare-software',
    title: 'Healthcare Software',
    description:
      'Compliant healthcare platforms: appointments, telemedicine and patient records.',
    icon: 'HeartPulse',
    features: ['Appointment booking', 'Telemedicine', 'Records management'],
  },
  {
    slug: 'insurance-software',
    title: 'Insurance Software',
    description:
      'Insurance and insurtech platforms for policies, claims, analytics and underwriting.',
    icon: 'ShieldCheck',
    features: ['Policy management', 'Claims workflow', 'Risk analytics'],
  },
  {
    slug: 'travel-portal',
    title: 'Travel Portal',
    description:
      'Travel and booking portals with real-time inventory, payments and itineraries.',
    icon: 'Plane',
    features: ['Flight & hotel search', 'Payments', 'Itinerary management'],
  },
  {
    slug: 'real-estate-platform',
    title: 'Real Estate Platform',
    description:
      'Property marketplaces with listings, virtual tours, maps and lead capture.',
    icon: 'Building',
    features: ['Listings & search', 'Map integration', 'Lead capture'],
  },
  {
    slug: 'marketplace-development',
    title: 'Marketplace Development',
    description:
      'Multi-vendor marketplaces with payments, ratings, escrow and seller dashboards.',
    icon: 'Store',
    features: ['Multi-vendor', 'Payments & escrow', 'Ratings & reviews'],
  },
  {
    slug: 'flutter-app-development',
    title: 'Flutter App Development',
    description:
      'Beautiful cross-platform Flutter apps with native performance from one codebase.',
    icon: 'Smartphone',
    features: ['iOS & Android', 'Native modules', 'Offline support'],
  },
  {
    slug: 'react-native-app-development',
    title: 'React Native App Development',
    description:
      'Production React Native apps with smooth animations and OTA updates.',
    icon: 'TabletSmartphone',
    features: ['Cross-platform', 'Push notifications', 'OTA updates'],
  },
  {
    slug: 'maintenance',
    title: 'Maintenance & Support',
    description:
      'Ongoing maintenance, monitoring and feature delivery to keep products healthy.',
    icon: 'Wrench',
    features: ['Monitoring', 'Bug fixes', 'Feature delivery'],
  },
  {
    slug: 'cloud-deployment',
    title: 'Cloud Deployment',
    description:
      'Reliable CI/CD and cloud deployment on AWS, Azure, Vercel and Firebase.',
    icon: 'CloudCog',
    features: ['CI/CD pipelines', 'Containerisation', 'Zero-downtime deploys'],
  },
  {
    slug: 'performance-optimization',
    title: 'Performance Optimization',
    description:
      'Lighthouse-driven performance work: Core Web Vitals, caching and bundle trimming.',
    icon: 'Gauge',
    features: ['Core Web Vitals', 'Caching strategy', 'Bundle optimisation'],
  },
  {
    slug: 'seo-optimization',
    title: 'SEO Optimization',
    description:
      'Technical SEO, structured data and content strategy that lifts organic rankings.',
    icon: 'Search',
    features: ['Technical SEO', 'Structured data', 'Content strategy'],
  },
];

export const featuredServices = services.filter((service) => service.featured);
