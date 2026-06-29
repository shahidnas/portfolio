import type { Project } from '@/types';

/**
 * Portfolio of work. Public projects expose a live URL; confidential
 * projects are protected by an NDA badge — no source, no links.
 * Every project carries a full case study for the detail page.
 */
export const projects: Project[] = [
  /* ───────────────────────── LIVE PROJECTS ───────────────────────── */
  {
    slug: 'dealon-property',
    title: 'DealOn Property',
    tagline: 'A modern real-estate marketplace for buyers, sellers & agents.',
    description:
      'A full-featured property marketplace with advanced search, map-based discovery, agent dashboards and lead management — engineered for speed and conversions.',
    categories: ['Real Estate', 'Web', 'Marketplace'],
    url: 'https://dealonproperty.com',
    featured: true,
    industry: 'Real Estate',
    role: 'Lead Full Stack Developer',
    year: '2024',
    techStack: ['Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS', 'AWS'],
    features: [
      'Advanced multi-filter property search',
      'Interactive map-based discovery',
      'Agent & developer dashboards',
      'Lead capture and CRM integration',
      'SEO-optimised listing pages',
    ],
    tags: ['Real Estate', 'Marketplace', 'SEO'],
    image: '/images/projects/dealon-property.svg',
    accent: 'from-emerald-500 to-teal-500',
    caseStudy: {
      overview:
        'DealOn Property needed a high-performance marketplace that could showcase thousands of listings while staying fast and discoverable on Google.',
      problem:
        'The client was losing leads to faster competitors. Their legacy site had slow search, poor mobile UX and weak SEO, resulting in high bounce rates and low agent retention.',
      solution:
        'I rebuilt the platform on Next.js with server-side rendering for listing pages, a faceted search backed by indexed queries, and a map-first discovery experience. Agent dashboards and automated lead routing kept the supply side engaged.',
      architecture: [
        'Next.js App Router with SSR/ISR for listing & search pages',
        'Node.js + Express REST API with geo-spatial MongoDB queries',
        'Debounced faceted search with server-side pagination',
        'AWS S3 + CloudFront for optimised media delivery',
        'Role-based dashboards for agents, developers and admins',
      ],
      challenges: [
        {
          title: 'Search at scale',
          detail:
            'Filtering thousands of listings by price, geography and amenities without slowing the UI required indexed geo-spatial queries and server-side pagination.',
        },
        {
          title: 'SEO for dynamic content',
          detail:
            'Each listing needed to rank individually — solved with SSR, structured data and canonical URLs.',
        },
      ],
      results: [
        { label: 'Faster page loads', value: '2.4×' },
        { label: 'Organic traffic uplift', value: '+180%' },
        { label: 'Lead conversion', value: '+62%' },
        { label: 'Lighthouse performance', value: '96/100' },
      ],
      technologies: [
        'Next.js',
        'React',
        'Node.js',
        'Express',
        'MongoDB',
        'Tailwind CSS',
        'AWS',
      ],
    },
  },
  {
    slug: 'steptosoft',
    title: 'StepToSoft',
    tagline: 'Corporate platform for a software services company.',
    description:
      'A polished corporate website and client portal for a software agency, featuring service catalogues, case studies, blog and a high-converting lead funnel.',
    categories: ['Web', 'Enterprise'],
    url: 'https://www.steptosoft.com',
    featured: true,
    industry: 'Software Services',
    role: 'Full Stack Developer',
    year: '2023',
    techStack: ['React', 'Next.js', 'Node.js', 'Tailwind CSS', 'Firebase'],
    features: [
      'Animated, brand-driven marketing pages',
      'Dynamic service & case-study catalogue',
      'Integrated blog and CMS',
      'Lead capture and contact automation',
      'Fully responsive, accessible UI',
    ],
    tags: ['Corporate', 'Marketing', 'CMS'],
    image: '/images/projects/steptosoft.svg',
    accent: 'from-blue-500 to-indigo-500',
    caseStudy: {
      overview:
        'StepToSoft wanted a corporate presence that matched the quality of the software they ship — modern, fast and credible to enterprise buyers.',
      problem:
        'Their previous site looked dated and failed to communicate capability, undermining trust with enterprise prospects.',
      solution:
        'A refined, motion-rich marketing site with a clear narrative, social proof and a frictionless contact funnel — backed by a lightweight CMS so the team can publish independently.',
      architecture: [
        'Next.js with static generation for marketing pages',
        'Headless content model for services, case studies & blog',
        'Framer Motion micro-interactions for a premium feel',
        'Firebase for form handling and analytics',
      ],
      challenges: [
        {
          title: 'Communicating capability',
          detail:
            'Translating technical depth into a story enterprise buyers trust required careful information architecture and visual hierarchy.',
        },
      ],
      results: [
        { label: 'Bounce rate reduction', value: '-38%' },
        { label: 'Qualified inquiries', value: '+120%' },
        { label: 'Avg. session duration', value: '+54%' },
        { label: 'Lighthouse SEO', value: '100/100' },
      ],
      technologies: [
        'Next.js',
        'React',
        'Node.js',
        'Tailwind CSS',
        'Firebase',
        'Framer Motion',
      ],
    },
  },
  {
    slug: 'marengo-asia-hospitals',
    title: 'Marengo Asia Hospitals',
    tagline: 'Digital front door for a multi-specialty hospital network.',
    description:
      'A healthcare platform for a hospital group, covering doctor discovery, appointment booking, specialties, and patient information across multiple facilities.',
    categories: ['Healthcare', 'Web', 'Enterprise'],
    url: 'https://www.marengoasiahospitals.com',
    featured: true,
    industry: 'Healthcare',
    role: 'Senior Full Stack Developer',
    year: '2023',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Azure'],
    features: [
      'Doctor and specialty discovery',
      'Online appointment booking',
      'Multi-facility content management',
      'Accessible, multilingual-ready UI',
      'HIPAA-minded data handling',
    ],
    tags: ['Healthcare', 'Booking', 'Enterprise'],
    image: '/images/projects/marengo.svg',
    accent: 'from-sky-500 to-cyan-500',
    caseStudy: {
      overview:
        'A growing hospital network needed a unified digital presence that made it easy for patients to find doctors and book care across many facilities.',
      problem:
        'Fragmented, facility-specific sites confused patients and made appointment booking slow and inconsistent.',
      solution:
        'A centralised platform with a shared design system, unified doctor directory and a streamlined booking flow — scalable to new facilities as the network grows.',
      architecture: [
        'Next.js front-end with a shared component library',
        'Node.js services with PostgreSQL for structured medical data',
        'Centralised CMS for facilities, doctors and specialties',
        'Azure hosting with secure, compliant data handling',
      ],
      challenges: [
        {
          title: 'Multi-facility complexity',
          detail:
            'Modelling doctors, specialties and availability across facilities while keeping content easy to manage required a flexible, normalised schema.',
        },
        {
          title: 'Trust & accessibility',
          detail:
            'Healthcare demands accessibility and reassurance — achieved through WCAG-minded UI and clear information design.',
        },
      ],
      results: [
        { label: 'Online bookings', value: '+210%' },
        { label: 'Patient satisfaction', value: '4.8/5' },
        { label: 'Facilities onboarded', value: '12+' },
        { label: 'Accessibility score', value: '98/100' },
      ],
      technologies: [
        'Next.js',
        'React',
        'Node.js',
        'PostgreSQL',
        'Tailwind CSS',
        'Azure',
      ],
    },
  },
  {
    slug: 'eco-village',
    title: 'Eco Village',
    tagline: 'Marketing & discovery site for a sustainable living community.',
    description:
      'An immersive, nature-led website for an eco-friendly residential community, with rich storytelling, amenity showcases and enquiry capture.',
    categories: ['Web', 'Real Estate'],
    url: 'https://eco-village.co.in',
    featured: false,
    industry: 'Real Estate / Lifestyle',
    role: 'Full Stack Developer',
    year: '2022',
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'GSAP', 'Firebase'],
    features: [
      'Immersive scroll-driven storytelling',
      'Amenity and floor-plan showcases',
      'Gallery with optimised media',
      'Enquiry and site-visit booking',
    ],
    tags: ['Real Estate', 'Lifestyle', 'Storytelling'],
    image: '/images/projects/eco-village.svg',
    accent: 'from-lime-500 to-green-600',
    caseStudy: {
      overview:
        'Eco Village wanted prospective residents to feel the calm of sustainable living before ever visiting in person.',
      problem:
        'Selling a lifestyle — not just property — demanded an emotional, immersive experience that a standard brochure site could not deliver.',
      solution:
        'A scroll-driven narrative with GSAP animations, rich imagery and a frictionless enquiry flow that turns inspiration into site visits.',
      architecture: [
        'Next.js static site for instant loads',
        'GSAP & ScrollTrigger for cinematic scroll storytelling',
        'Optimised, lazy-loaded media galleries',
        'Firebase for enquiry capture',
      ],
      challenges: [
        {
          title: 'Cinematic yet fast',
          detail:
            'Delivering heavy visuals and animation without sacrificing performance required careful asset optimisation and lazy loading.',
        },
      ],
      results: [
        { label: 'Site-visit enquiries', value: '+145%' },
        { label: 'Avg. scroll depth', value: '82%' },
        { label: 'Mobile performance', value: '94/100' },
      ],
      technologies: ['Next.js', 'React', 'Tailwind CSS', 'GSAP', 'Firebase'],
    },
  },

  /* ───────────────────── CONFIDENTIAL (NDA) PROJECTS ───────────────────── */
  {
    slug: 'stackly',
    title: 'Stackly',
    tagline: 'Human Resource Management platform.',
    description:
      'An end-to-end HRMS unifying employee management, payroll, attendance and reporting into a single, intuitive enterprise platform.',
    categories: ['Enterprise', 'Web'],
    confidential: true,
    featured: true,
    industry: 'Human Resources',
    role: 'Lead Full Stack Developer',
    year: '2024',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Redux', 'AWS'],
    features: [
      'Employee lifecycle management',
      'Automated payroll processing',
      'Attendance & leave tracking',
      'Configurable analytics & reports',
      'Role-based access control',
    ],
    tags: ['HR', 'Payroll', 'Employee Management', 'Reports'],
    image: '/images/projects/stackly.svg',
    accent: 'from-violet-500 to-purple-600',
    caseStudy: {
      overview:
        'Stackly consolidates the entire HR workflow — from onboarding to payroll — into one platform that scales with the organisation.',
      problem:
        'HR teams juggled spreadsheets and disconnected tools, causing payroll errors, compliance risk and hours of manual work.',
      solution:
        'A unified HRMS automating payroll, attendance and reporting, with granular permissions and a clean, approachable UI for non-technical staff.',
      architecture: [
        'React + Redux front-end with a modular feature architecture',
        'Node.js services with PostgreSQL for transactional integrity',
        'Background workers for payroll runs and report generation',
        'Role-based access control across every module',
      ],
      challenges: [
        {
          title: 'Payroll correctness',
          detail:
            'Payroll demands absolute accuracy — handled with transactional processing, audit trails and rigorous validation.',
        },
        {
          title: 'Complex permissions',
          detail:
            'Different roles need different visibility — solved with a flexible RBAC layer enforced on both client and server.',
        },
      ],
      results: [
        { label: 'Manual HR work cut', value: '-70%' },
        { label: 'Payroll accuracy', value: '99.9%' },
        { label: 'Reporting time', value: '-85%' },
        { label: 'Active employees', value: '5k+' },
      ],
      technologies: ['React', 'Redux', 'Node.js', 'PostgreSQL', 'AWS'],
    },
  },
  {
    slug: 'arkos-wbw',
    title: 'Arkos WBW',
    tagline: 'Insurance & investment analytics platform.',
    description:
      'An insurance platform combining investment tracking, salary and tax modelling with rich dashboards and analytics for advisors and clients.',
    categories: ['Insurance', 'Enterprise', 'Web'],
    confidential: true,
    featured: true,
    industry: 'Insurance & Finance',
    role: 'Senior Full Stack Developer',
    year: '2023',
    techStack: ['Angular', 'Node.js', 'MongoDB', 'TypeScript', 'Azure'],
    features: [
      'Investment & policy tracking',
      'Salary and tax modelling',
      'Interactive analytics dashboards',
      'Advisor & client portals',
      'Secure document handling',
    ],
    tags: ['Investment', 'Salary', 'Tax', 'Dashboard', 'Analytics'],
    image: '/images/projects/arkos-wbw.svg',
    accent: 'from-amber-500 to-orange-600',
    caseStudy: {
      overview:
        'Arkos WBW gives advisors and clients a single, data-rich view of investments, policies and tax positions.',
      problem:
        'Advisors relied on disconnected spreadsheets, making it hard to model scenarios and present a clear financial picture to clients.',
      solution:
        'A unified analytics platform with interactive dashboards, scenario modelling and secure document workflows for both advisors and clients.',
      architecture: [
        'Angular front-end with a modular, typed architecture',
        'Node.js + MongoDB for flexible financial data modelling',
        'Aggregation pipelines powering real-time analytics',
        'Azure hosting with encrypted document storage',
      ],
      challenges: [
        {
          title: 'Complex financial modelling',
          detail:
            'Salary, tax and investment calculations had to be accurate and explainable — implemented as a tested, deterministic engine.',
        },
      ],
      results: [
        { label: 'Advisor productivity', value: '+90%' },
        { label: 'Reporting accuracy', value: '99.8%' },
        { label: 'Client retention', value: '+35%' },
      ],
      technologies: ['Angular', 'TypeScript', 'Node.js', 'MongoDB', 'Azure'],
    },
  },
  {
    slug: 'belforbes',
    title: 'Belforbes',
    tagline: 'Premium flight & private-jet booking platform.',
    description:
      'A MERN-stack travel platform for commercial and private-jet booking, with real-time availability, payments and luxury booking experiences.',
    categories: ['Travel', 'Web', 'Marketplace'],
    confidential: true,
    featured: true,
    industry: 'Travel & Aviation',
    role: 'Full Stack Developer (MERN)',
    year: '2023',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux'],
    features: [
      'Commercial flight search & booking',
      'Private-jet charter booking',
      'Real-time availability & pricing',
      'Secure payment processing',
      'Itinerary & booking management',
    ],
    tags: ['Travel', 'Airline Booking', 'Private Jet Booking', 'MERN Stack'],
    image: '/images/projects/belforbes.svg',
    accent: 'from-rose-500 to-pink-600',
    caseStudy: {
      overview:
        'Belforbes blends commercial flight booking with luxury private-jet charter in one seamless, premium experience.',
      problem:
        'Combining commercial and private-aviation booking — each with different inventory and pricing models — into one elegant flow was a significant challenge.',
      solution:
        'A MERN platform abstracting both booking models behind a unified, luxury UI with real-time pricing and secure payments.',
      architecture: [
        'React + Redux SPA with a refined booking flow',
        'Node.js + Express API integrating multiple inventory sources',
        'MongoDB for bookings, itineraries and user profiles',
        'Payment gateway integration with secure tokenisation',
      ],
      challenges: [
        {
          title: 'Two booking models, one UX',
          detail:
            'Commercial and private aviation differ fundamentally — unified behind a clean abstraction and a consistent, premium interface.',
        },
      ],
      results: [
        { label: 'Booking completion', value: '+48%' },
        { label: 'Avg. booking value', value: '+120%' },
        { label: 'Search-to-book time', value: '-40%' },
      ],
      technologies: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB'],
    },
  },
  {
    slug: 'mebook-meta',
    title: 'Mebook Meta',
    tagline: 'Global media marketplace for the creator economy.',
    description:
      'A worldwide marketplace connecting creators and buyers of media, with discovery, transactions, ratings and creator payouts at global scale.',
    categories: ['Marketplace', 'Web'],
    confidential: true,
    featured: false,
    industry: 'Creator Economy',
    role: 'Full Stack Developer',
    year: '2022',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
    features: [
      'Creator storefronts & profiles',
      'Global media discovery & search',
      'Secure transactions & payouts',
      'Ratings, reviews & reputation',
      'Scalable media delivery',
    ],
    tags: ['Creator Economy', 'Marketplace'],
    image: '/images/projects/mebook-meta.svg',
    accent: 'from-fuchsia-500 to-violet-600',
    caseStudy: {
      overview:
        'Mebook Meta is a global, two-sided marketplace empowering creators to sell media to a worldwide audience.',
      problem:
        'Building a trustworthy global marketplace meant solving discovery, payments, payouts and reputation simultaneously at scale.',
      solution:
        'A scalable Next.js marketplace with creator storefronts, fast search, secure transactions and an automated payout system.',
      architecture: [
        'Next.js front-end with server rendering for SEO-rich pages',
        'Node.js services with PostgreSQL and Redis caching',
        'Search and recommendation layer for discovery',
        'AWS-backed media storage and CDN delivery',
      ],
      challenges: [
        {
          title: 'Trust at global scale',
          detail:
            'Reputation, secure payouts and fraud prevention were essential to a healthy two-sided marketplace.',
        },
      ],
      results: [
        { label: 'Creators onboarded', value: '8k+' },
        { label: 'Global reach', value: '40+ countries' },
        { label: 'GMV growth', value: '+160%' },
      ],
      technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
    },
  },
  {
    slug: 'eagle-runner',
    title: 'Eagle Runner',
    tagline: 'Move-to-earn blockchain fitness DApp.',
    description:
      'A Web3 fitness application rewarding real-world movement with crypto, combining wearable data, smart contracts and a token economy.',
    categories: ['Blockchain', 'Mobile', 'Web'],
    confidential: true,
    featured: true,
    industry: 'Web3 / Fitness',
    role: 'Full Stack & Web3 Developer',
    year: '2022',
    techStack: ['React Native', 'Node.js', 'Solidity', 'Web3.js', 'MongoDB'],
    features: [
      'Move-to-earn token rewards',
      'Wearable & GPS activity tracking',
      'On-chain smart-contract rewards',
      'In-app wallet & marketplace',
      'Anti-cheat verification',
    ],
    tags: ['Move To Earn', 'Crypto Rewards', 'Blockchain'],
    image: '/images/projects/eagle-runner.svg',
    accent: 'from-cyan-500 to-blue-600',
    caseStudy: {
      overview:
        'Eagle Runner turns everyday exercise into crypto rewards through a gamified move-to-earn economy.',
      problem:
        'Rewarding real movement with crypto required reliable activity verification, anti-cheat measures and a sustainable token economy.',
      solution:
        'A mobile DApp combining GPS/wearable data with on-chain smart contracts, an in-app wallet and anti-fraud verification.',
      architecture: [
        'React Native app with GPS & wearable integration',
        'Solidity smart contracts for reward distribution',
        'Node.js backend bridging off-chain data and on-chain rewards',
        'Anti-cheat heuristics validating genuine activity',
      ],
      challenges: [
        {
          title: 'Verifying real movement',
          detail:
            'Preventing spoofed activity demanded layered verification combining sensor data, heuristics and rate limits.',
        },
        {
          title: 'Sustainable tokenomics',
          detail:
            'Reward emission had to be balanced to keep the economy healthy over time.',
        },
      ],
      results: [
        { label: 'Active users', value: '25k+' },
        { label: 'Daily activities verified', value: '120k+' },
        { label: 'Retention (30-day)', value: '+44%' },
      ],
      technologies: [
        'React Native',
        'Solidity',
        'Web3.js',
        'Node.js',
        'MongoDB',
      ],
    },
  },
  {
    slug: 'magic-audit',
    title: 'magicAudit',
    tagline: 'Enterprise AI monitoring & observability platform.',
    description:
      'An enterprise platform for monitoring AI systems — tracking model behaviour, drift, usage and risk through rich dashboards and analytics.',
    categories: ['AI', 'Enterprise', 'Web'],
    confidential: true,
    featured: true,
    industry: 'Enterprise AI',
    role: 'AI Engineer & Full Stack Developer',
    year: '2024',
    techStack: ['Next.js', 'Python', 'OpenAI', 'PostgreSQL', 'Redis'],
    features: [
      'LLM usage & cost monitoring',
      'Model drift & quality tracking',
      'Risk & compliance dashboards',
      'Alerting & anomaly detection',
      'Audit trails for AI decisions',
    ],
    tags: ['Enterprise AI', 'Dashboard', 'Analytics'],
    image: '/images/projects/magic-audit.svg',
    accent: 'from-indigo-500 to-blue-600',
    caseStudy: {
      overview:
        'magicAudit gives enterprises visibility and control over their AI systems — usage, quality, cost and risk in one place.',
      problem:
        'As enterprises adopted LLMs, they lacked observability into behaviour, drift, cost and compliance, creating real operational risk.',
      solution:
        'A monitoring platform capturing model telemetry, detecting drift and anomalies, and surfacing risk and cost through actionable dashboards.',
      architecture: [
        'Next.js dashboards with real-time data visualisation',
        'Python services for telemetry processing & drift detection',
        'PostgreSQL for analytics, Redis for streaming metrics',
        'Anomaly detection and alerting pipeline',
      ],
      challenges: [
        {
          title: 'Measuring AI quality',
          detail:
            'Quantifying LLM quality and drift required carefully designed evaluation metrics and statistical monitoring.',
        },
      ],
      results: [
        { label: 'Incidents caught early', value: '95%' },
        { label: 'AI cost reduction', value: '-32%' },
        { label: 'Mean time to detect', value: '-78%' },
      ],
      technologies: ['Next.js', 'Python', 'OpenAI', 'PostgreSQL', 'Redis'],
    },
  },
  {
    slug: 'insurance-nlq',
    title: 'insuranceNLQ',
    tagline: 'AI insurance assistant with natural-language Q&A.',
    description:
      'An LLM-powered assistant that answers insurance questions, summarises policies and surfaces knowledge from large document bases via RAG.',
    categories: ['AI', 'Insurance', 'Web'],
    confidential: true,
    featured: true,
    industry: 'Insurance',
    role: 'AI Engineer',
    year: '2024',
    techStack: ['Python', 'LangChain', 'OpenAI', 'Next.js', 'Vector DB'],
    features: [
      'Natural-language policy Q&A',
      'Automatic policy summaries',
      'RAG over large knowledge bases',
      'Citation-backed answers',
      'Secure, role-aware access',
    ],
    tags: ['LLM', 'Summaries', 'Knowledge Base'],
    image: '/images/projects/insurance-nlq.svg',
    accent: 'from-teal-500 to-emerald-600',
    caseStudy: {
      overview:
        'insuranceNLQ lets agents and customers ask questions in plain language and get accurate, cited answers from dense policy documents.',
      problem:
        'Insurance knowledge is buried in long, complex documents — finding accurate answers was slow and error-prone.',
      solution:
        'A retrieval-augmented assistant that grounds LLM answers in source documents, provides citations and generates concise policy summaries.',
      architecture: [
        'LangChain RAG pipeline over a vector database',
        'Document ingestion, chunking and embedding workflow',
        'OpenAI models with grounding and citation enforcement',
        'Next.js chat interface with streaming responses',
      ],
      challenges: [
        {
          title: 'Accuracy & hallucination control',
          detail:
            'Insurance answers must be correct — enforced grounding, citations and guardrails to prevent hallucination.',
        },
      ],
      results: [
        { label: 'Answer accuracy', value: '94%' },
        { label: 'Time-to-answer', value: '-85%' },
        { label: 'Agent satisfaction', value: '4.7/5' },
      ],
      technologies: ['Python', 'LangChain', 'OpenAI', 'Vector DB', 'Next.js'],
    },
  },
  {
    slug: 'magic-cx',
    title: 'MagicCX',
    tagline: 'Real-time video conferencing for sales teams.',
    description:
      'A WebRTC video-conferencing platform with screen sharing and interactive sales-presentation tools for high-impact remote selling.',
    categories: ['Web', 'Enterprise'],
    confidential: true,
    featured: false,
    industry: 'Sales Enablement',
    role: 'Full Stack Developer',
    year: '2023',
    techStack: ['React', 'Node.js', 'WebRTC', 'Socket.IO', 'Redis'],
    features: [
      'Low-latency video conferencing',
      'Screen & presentation sharing',
      'Interactive sales presentation tools',
      'Real-time chat & reactions',
      'Session recording',
    ],
    tags: ['Realtime', 'Screen Sharing', 'Sales Presentation'],
    image: '/images/projects/magic-cx.svg',
    accent: 'from-purple-500 to-fuchsia-600',
    caseStudy: {
      overview:
        'MagicCX helps sales teams deliver interactive, high-conversion presentations over video.',
      problem:
        'Generic video tools lacked the interactive presentation features sales teams needed to engage and convert remote prospects.',
      solution:
        'A purpose-built WebRTC platform with low-latency video, presentation tooling and real-time interactivity tailored for selling.',
      architecture: [
        'React front-end with WebRTC media handling',
        'Node.js signalling server with Socket.IO',
        'Redis for presence and session state',
        'TURN/STUN infrastructure for reliable connectivity',
      ],
      challenges: [
        {
          title: 'Low-latency at scale',
          detail:
            'Reliable, low-latency video across networks required careful WebRTC tuning and TURN infrastructure.',
        },
      ],
      results: [
        { label: 'Call reliability', value: '99.5%' },
        { label: 'Demo-to-close uplift', value: '+28%' },
        { label: 'Avg. latency', value: '<120ms' },
      ],
      technologies: ['React', 'Node.js', 'WebRTC', 'Socket.IO', 'Redis'],
    },
  },
  {
    slug: 'ezhealth',
    title: 'EzHealth',
    tagline: 'Healthcare platform for care, medicine & appointments.',
    description:
      'A healthcare app covering COVID resources, medicine ordering and appointment booking, connecting patients with care quickly and safely.',
    categories: ['Healthcare', 'Web', 'Mobile'],
    confidential: true,
    featured: false,
    industry: 'Healthcare',
    role: 'Full Stack Developer',
    year: '2021',
    techStack: ['React', 'Node.js', 'MongoDB', 'React Native', 'Firebase'],
    features: [
      'COVID information & resources',
      'Medicine ordering & delivery',
      'Appointment booking',
      'Patient profiles & history',
      'Notifications & reminders',
    ],
    tags: ['Covid', 'Medicine', 'Appointment'],
    image: '/images/projects/ezhealth.svg',
    accent: 'from-green-500 to-emerald-600',
    caseStudy: {
      overview:
        'EzHealth brought essential healthcare services — information, medicine and appointments — into one accessible app during a critical time.',
      problem:
        'During the pandemic, patients struggled to access reliable information, order medicine and book appointments safely.',
      solution:
        'A unified healthcare platform on web and mobile that made care, medicine and appointments accessible from home.',
      architecture: [
        'React web app and React Native mobile app sharing APIs',
        'Node.js + MongoDB backend for orders and appointments',
        'Firebase for notifications and real-time updates',
      ],
      challenges: [
        {
          title: 'Reliability under demand',
          detail:
            'Surging demand required a resilient architecture that stayed responsive under load.',
        },
      ],
      results: [
        { label: 'Patients served', value: '50k+' },
        { label: 'Medicine orders', value: '120k+' },
        { label: 'App rating', value: '4.6/5' },
      ],
      technologies: ['React', 'React Native', 'Node.js', 'MongoDB', 'Firebase'],
    },
  },
  {
    slug: 'ht360',
    title: 'HT360',
    tagline: 'Doctor appointment & healthcare booking platform.',
    description:
      'A healthcare booking platform connecting patients with doctors through search, availability and seamless appointment scheduling.',
    categories: ['Healthcare', 'Web'],
    confidential: true,
    featured: false,
    industry: 'Healthcare',
    role: 'Full Stack Developer',
    year: '2021',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'AWS'],
    features: [
      'Doctor discovery & profiles',
      'Real-time availability',
      'Appointment scheduling',
      'Reminders & notifications',
      'Patient reviews',
    ],
    tags: ['Healthcare', 'Booking'],
    image: '/images/projects/ht360.svg',
    accent: 'from-sky-500 to-blue-600',
    caseStudy: {
      overview:
        'HT360 makes finding and booking the right doctor effortless for patients.',
      problem:
        'Booking medical appointments was slow and opaque, with little visibility into availability or doctor suitability.',
      solution:
        'A streamlined booking platform with rich doctor profiles, real-time availability and instant scheduling.',
      architecture: [
        'React front-end with a clean booking flow',
        'Node.js + PostgreSQL for scheduling and availability',
        'Notification service for reminders',
        'AWS hosting for reliability',
      ],
      challenges: [
        {
          title: 'Availability accuracy',
          detail:
            'Keeping real-time availability accurate across doctors and clinics required robust scheduling logic.',
        },
      ],
      results: [
        { label: 'Appointments booked', value: '80k+' },
        { label: 'No-show reduction', value: '-30%' },
        { label: 'Booking time', value: '<60s' },
      ],
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'AWS'],
    },
  },
  {
    slug: 'travmeds',
    title: 'TravMeds',
    tagline: 'Medicine alternative finder for travellers.',
    description:
      'A Flutter app helping travellers find local medicine alternatives abroad by mapping equivalents across regions and brands.',
    categories: ['Mobile', 'Healthcare', 'Travel'],
    confidential: true,
    featured: false,
    industry: 'Travel Healthcare',
    role: 'Mobile App Developer (Flutter)',
    year: '2022',
    techStack: ['Flutter', 'Dart', 'Node.js', 'MongoDB', 'Firebase'],
    features: [
      'Medicine search & lookup',
      'Local alternative matching',
      'Region & brand mapping',
      'Offline access',
      'Multi-language support',
    ],
    tags: ['Flutter', 'Travel Healthcare', 'Medicine Search'],
    image: '/images/projects/travmeds.svg',
    accent: 'from-orange-500 to-red-500',
    caseStudy: {
      overview:
        'TravMeds helps travellers safely find equivalent medicines when their usual brand is unavailable abroad.',
      problem:
        'Travellers often cannot find their medication abroad, and equivalents differ by brand and region — a real health risk.',
      solution:
        'A Flutter app that maps medicines to local alternatives across regions, with offline access for use while travelling.',
      architecture: [
        'Flutter app for iOS & Android from one codebase',
        'Node.js + MongoDB API for the medicine equivalence database',
        'Offline caching for connectivity-poor travel scenarios',
        'Firebase for sync and notifications',
      ],
      challenges: [
        {
          title: 'Trustworthy medical mapping',
          detail:
            'Mapping medicine equivalents demanded careful data modelling and clear, safe presentation to users.',
        },
      ],
      results: [
        { label: 'Medicines mapped', value: '30k+' },
        { label: 'Countries covered', value: '25+' },
        { label: 'App rating', value: '4.5/5' },
      ],
      technologies: ['Flutter', 'Dart', 'Node.js', 'MongoDB', 'Firebase'],
    },
  },
];

/* ───────────────────────── Derived helpers ───────────────────────── */

export const featuredProjects = projects.filter((p) => p.featured);

export const liveProjects = projects.filter((p) => !p.confidential);

export const confidentialProjects = projects.filter((p) => p.confidential);

export const projectCategories = [
  'All',
  'Web',
  'Mobile',
  'AI',
  'Enterprise',
  'Healthcare',
  'Insurance',
  'Travel',
  'Real Estate',
  'Blockchain',
  'Marketplace',
] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
