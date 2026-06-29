import type { SkillGroup } from '@/types';

/**
 * Skill matrix grouped by discipline. `icon` values are react-icons
 * identifiers (Si* = Simple Icons, Fa* = Font Awesome, Tb* = Tabler)
 * resolved dynamically by the icon registry in `@/lib/icons`.
 */
export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    description:
      'Pixel-perfect, accessible and blazing-fast interfaces with modern React tooling.',
    skills: [
      { name: 'React.js', level: 98, icon: 'SiReact', category: 'Frontend' },
      { name: 'Next.js', level: 97, icon: 'SiNextdotjs', category: 'Frontend' },
      { name: 'Angular', level: 88, icon: 'SiAngular', category: 'Frontend' },
      {
        name: 'JavaScript',
        level: 98,
        icon: 'SiJavascript',
        category: 'Frontend',
      },
      {
        name: 'TypeScript',
        level: 96,
        icon: 'SiTypescript',
        category: 'Frontend',
      },
      { name: 'Redux', level: 92, icon: 'SiRedux', category: 'Frontend' },
      {
        name: 'Tailwind CSS',
        level: 97,
        icon: 'SiTailwindcss',
        category: 'Frontend',
      },
      {
        name: 'Bootstrap',
        level: 90,
        icon: 'SiBootstrap',
        category: 'Frontend',
      },
      { name: 'Material UI', level: 91, icon: 'SiMui', category: 'Frontend' },
      { name: 'HTML5', level: 99, icon: 'SiHtml5', category: 'Frontend' },
      { name: 'CSS3', level: 97, icon: 'SiCss3', category: 'Frontend' },
      {
        name: 'Framer Motion',
        level: 93,
        icon: 'SiFramer',
        category: 'Frontend',
      },
      { name: 'GSAP', level: 90, icon: 'SiGreensock', category: 'Frontend' },
    ],
  },
  {
    category: 'Backend',
    description:
      'Robust, secure and well-architected APIs and services that scale under load.',
    skills: [
      { name: 'Node.js', level: 96, icon: 'SiNodedotjs', category: 'Backend' },
      {
        name: 'Express.js',
        level: 95,
        icon: 'SiExpress',
        category: 'Backend',
      },
      { name: 'Java', level: 87, icon: 'FaJava', category: 'Backend' },
      { name: 'Python', level: 93, icon: 'SiPython', category: 'Backend' },
      { name: 'REST API', level: 97, icon: 'TbApi', category: 'Backend' },
      { name: 'GraphQL', level: 89, icon: 'SiGraphql', category: 'Backend' },
      { name: 'MongoDB', level: 95, icon: 'SiMongodb', category: 'Backend' },
      { name: 'MySQL', level: 92, icon: 'SiMysql', category: 'Backend' },
      {
        name: 'PostgreSQL',
        level: 93,
        icon: 'SiPostgresql',
        category: 'Backend',
      },
      { name: 'Redis', level: 88, icon: 'SiRedis', category: 'Backend' },
      {
        name: 'Authentication',
        level: 94,
        icon: 'TbShieldLock',
        category: 'Backend',
      },
      { name: 'JWT', level: 93, icon: 'SiJsonwebtokens', category: 'Backend' },
    ],
  },
  {
    category: 'Cloud',
    description:
      'Cloud-native delivery with CI/CD, containers and infrastructure best practices.',
    skills: [
      { name: 'AWS', level: 91, icon: 'SiAmazon', category: 'Cloud' },
      { name: 'Azure', level: 85, icon: 'TbBrandAzure', category: 'Cloud' },
      { name: 'Firebase', level: 92, icon: 'SiFirebase', category: 'Cloud' },
      { name: 'Docker', level: 90, icon: 'SiDocker', category: 'Cloud' },
      {
        name: 'GitHub Actions',
        level: 89,
        icon: 'SiGithubactions',
        category: 'Cloud',
      },
    ],
  },
  {
    category: 'Mobile',
    description:
      'Cross-platform mobile apps with native performance and a single codebase.',
    skills: [
      { name: 'React Native', level: 93, icon: 'SiReact', category: 'Mobile' },
      { name: 'Flutter', level: 88, icon: 'SiFlutter', category: 'Mobile' },
    ],
  },
  {
    category: 'AI',
    description:
      'Production-grade generative-AI products: chatbots, RAG and LLM pipelines.',
    skills: [
      { name: 'Python', level: 93, icon: 'SiPython', category: 'AI' },
      { name: 'OpenAI', level: 94, icon: 'SiOpenai', category: 'AI' },
      { name: 'LangChain', level: 91, icon: 'SiLangchain', category: 'AI' },
      { name: 'RAG', level: 92, icon: 'TbDatabaseSearch', category: 'AI' },
      {
        name: 'Generative AI',
        level: 93,
        icon: 'TbSparkles',
        category: 'AI',
      },
      {
        name: 'Prompt Engineering',
        level: 95,
        icon: 'TbPrompt',
        category: 'AI',
      },
      { name: 'AI Chatbots', level: 94, icon: 'TbMessageChatbot', category: 'AI' },
      { name: 'LLMs', level: 92, icon: 'TbBrain', category: 'AI' },
    ],
  },
  {
    category: 'Data Engineering',
    description:
      'Reliable data pipelines and vector stores that power AI and analytics.',
    skills: [
      {
        name: 'Vector Database',
        level: 90,
        icon: 'TbVector',
        category: 'Data Engineering',
      },
      {
        name: 'Data Pipelines',
        level: 89,
        icon: 'TbBinaryTree',
        category: 'Data Engineering',
      },
    ],
  },
];

/** Flat list of every skill — handy for filtering & counts. */
export const allSkills = skillGroups.flatMap((group) => group.skills);

export const skillCategories = skillGroups.map((group) => group.category);
