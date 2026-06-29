import type { ProcessStep } from '@/types';

/** The 7-stage delivery process clients walk through on every engagement. */
export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery',
    description:
      'I dig into your goals, users and constraints to deeply understand the problem before writing a line of code.',
    icon: 'Telescope',
    deliverables: ['Requirements brief', 'Goal alignment', 'Scope definition'],
  },
  {
    step: '02',
    title: 'Planning',
    description:
      'A clear roadmap with architecture, milestones and timelines so you always know what comes next.',
    icon: 'ClipboardList',
    deliverables: ['Technical plan', 'Architecture', 'Milestones'],
  },
  {
    step: '03',
    title: 'Design',
    description:
      'Wireframes and polished, on-brand UI that balance beauty, usability and conversion.',
    icon: 'PenTool',
    deliverables: ['Wireframes', 'UI design', 'Design system'],
  },
  {
    step: '04',
    title: 'Development',
    description:
      'Clean, well-tested, scalable code built with modern best practices and transparent progress.',
    icon: 'Code2',
    deliverables: ['Production code', 'Reusable components', 'API integration'],
  },
  {
    step: '05',
    title: 'Testing',
    description:
      'Rigorous testing across devices and edge cases to guarantee a reliable, polished experience.',
    icon: 'TestTube2',
    deliverables: ['QA & testing', 'Cross-device checks', 'Bug fixes'],
  },
  {
    step: '06',
    title: 'Deployment',
    description:
      'Smooth, zero-downtime deployment with CI/CD, monitoring and performance tuning.',
    icon: 'Rocket',
    deliverables: ['CI/CD setup', 'Cloud deployment', 'Performance tuning'],
  },
  {
    step: '07',
    title: 'Maintenance',
    description:
      'Ongoing support, monitoring and improvements to keep your product healthy and growing.',
    icon: 'LifeBuoy',
    deliverables: ['Monitoring', 'Support', 'Continuous improvement'],
  },
];
