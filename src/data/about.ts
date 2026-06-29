import type { TimelineEntry } from '@/types';

/** Professional narrative shown in the About section. */
export const aboutStory = {
  intro:
    'I am Ashraf Jamil — a Senior Full Stack Developer, AI Engineer and Mobile App Developer with over a decade of experience turning ambitious ideas into production-grade products.',
  paragraphs: [
    'Over the past 10+ years I have architected and shipped enterprise web applications, SaaS platforms, AI products and high-performance mobile apps for clients across the globe. My work spans real estate, healthcare, insurance, travel, fintech and Web3 — always with the same goal: build something fast, beautiful and built to last.',
    'I hold a B.Tech from Asansol Engineering College, but my real education has been in the trenches — debugging at 2am, scaling systems under load, and obsessing over the details that separate good products from great ones. I bring that same intensity to every engagement.',
    'Today I focus on the intersection of modern full-stack engineering and generative AI — building intelligent products with Next.js, Node.js, Python and LLMs that genuinely move the needle for businesses. When you hire me, you get a senior partner who owns outcomes, communicates clearly and ships work you can be proud of.',
  ],
  mission:
    'To help businesses worldwide build exceptional digital products — combining world-class engineering, thoughtful design and cutting-edge AI to create software that is fast, scalable and a joy to use.',
};

/** Career & education timeline. */
export const timeline: TimelineEntry[] = [
  {
    year: '2014',
    title: 'B.Tech',
    organization: 'Asansol Engineering College',
    description:
      'Graduated with a strong foundation in software engineering, data structures and systems.',
    type: 'education',
  },
  {
    year: '2015',
    title: 'Software Engineer',
    organization: 'Early Career',
    description:
      'Began building web applications professionally, mastering JavaScript, React and Node.js in production.',
    type: 'work',
  },
  {
    year: '2018',
    title: 'Senior Full Stack Developer',
    organization: 'Product & Agency Work',
    description:
      'Led full-stack delivery of SaaS and enterprise platforms, owning architecture and mentoring teams.',
    type: 'work',
  },
  {
    year: '2020',
    title: 'Mobile App Development',
    organization: 'Cross-Platform Focus',
    description:
      'Expanded into React Native and Flutter, shipping healthcare and travel apps to iOS and Android.',
    type: 'milestone',
  },
  {
    year: '2022',
    title: 'AI Engineering',
    organization: 'Generative AI Specialisation',
    description:
      'Began building production AI products — chatbots, RAG systems and LLM pipelines with OpenAI and LangChain.',
    type: 'milestone',
  },
  {
    year: '2024',
    title: 'Independent Senior Consultant',
    organization: 'Global Clients',
    description:
      'Partnering with international clients to deliver premium web, mobile and AI products end-to-end.',
    type: 'work',
  },
];
