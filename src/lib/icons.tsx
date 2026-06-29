/**
 * Central icon registry. Data files reference icons by string identifier;
 * this registry resolves them to components with explicit named imports so
 * the bundle stays tree-shaken. Unknown names fall back gracefully.
 */
import type { ComponentType, SVGProps } from 'react';

// ── Brand / tech icons (react-icons) ──────────────────────────────
import {
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiJavascript,
  SiTypescript,
  SiRedux,
  SiTailwindcss,
  SiBootstrap,
  SiMui,
  SiHtml5,
  SiCss3,
  SiFramer,
  SiGreensock,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiGraphql,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiRedis,
  SiJsonwebtokens,
  SiAmazon,
  SiFirebase,
  SiDocker,
  SiGithubactions,
  SiFlutter,
  SiOpenai,
  SiLangchain,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import {
  TbApi,
  TbShieldLock,
  TbBrandAzure,
  TbDatabaseSearch,
  TbSparkles,
  TbPrompt,
  TbMessageChatbot,
  TbBrain,
  TbVector,
  TbBinaryTree,
} from 'react-icons/tb';

// ── UI / lucide icons ─────────────────────────────────────────────
import {
  Globe,
  Building2,
  Layers,
  Sparkles,
  MessageSquareCode,
  BrainCircuit,
  Atom,
  Rocket,
  Server,
  Webhook,
  Users,
  Network,
  HeartPulse,
  ShieldCheck,
  Plane,
  Building,
  Store,
  Smartphone,
  TabletSmartphone,
  Wrench,
  CloudCog,
  Gauge,
  Search,
  CalendarClock,
  FolderKanban,
  Cpu,
  Smile,
  Telescope,
  ClipboardList,
  PenTool,
  Code2,
  TestTube2,
  LifeBuoy,
  Zap,
  MessagesSquare,
  Gem,
  Target,
  Eye,
  GraduationCap,
  type LucideProps,
} from 'lucide-react';

type AnyIcon =
  | ComponentType<SVGProps<SVGSVGElement>>
  | ComponentType<LucideProps>;

const registry: Record<string, AnyIcon> = {
  // tech
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiJavascript,
  SiTypescript,
  SiRedux,
  SiTailwindcss,
  SiBootstrap,
  SiMui,
  SiHtml5,
  SiCss3,
  SiFramer,
  SiGreensock,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiGraphql,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiRedis,
  SiJsonwebtokens,
  SiAmazon,
  SiFirebase,
  SiDocker,
  SiGithubactions,
  SiFlutter,
  SiOpenai,
  SiLangchain,
  FaJava,
  TbApi,
  TbShieldLock,
  TbBrandAzure,
  TbDatabaseSearch,
  TbSparkles,
  TbPrompt,
  TbMessageChatbot,
  TbBrain,
  TbVector,
  TbBinaryTree,
  // ui
  Globe,
  Building2,
  Layers,
  Sparkles,
  MessageSquareCode,
  BrainCircuit,
  Atom,
  Rocket,
  Server,
  Webhook,
  Users,
  Network,
  HeartPulse,
  ShieldCheck,
  Plane,
  Building,
  Store,
  Smartphone,
  TabletSmartphone,
  Wrench,
  CloudCog,
  Gauge,
  Search,
  CalendarClock,
  FolderKanban,
  Cpu,
  Smile,
  Telescope,
  ClipboardList,
  PenTool,
  Code2,
  TestTube2,
  LifeBuoy,
  Zap,
  MessagesSquare,
  Gem,
  Target,
  Eye,
  GraduationCap,
};

export interface IconProps {
  name: string;
  className?: string;
  'aria-hidden'?: boolean;
}

/**
 * Resolve and render an icon by its registry name.
 * Falls back to a neutral `Code2` glyph if the name is unknown.
 */
export function Icon({ name, className, ...rest }: IconProps) {
  const Resolved = registry[name] ?? Code2;
  return <Resolved className={className} aria-hidden {...rest} />;
}

export function hasIcon(name: string): boolean {
  return name in registry;
}
