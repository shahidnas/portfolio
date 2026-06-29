import { Marquee } from '@/components/magic/marquee';
import { Icon } from '@/lib/icons';

/** Curated tech logos for the trust-building scrolling wall. */
const logos = [
  { name: 'React', icon: 'SiReact' },
  { name: 'Next.js', icon: 'SiNextdotjs' },
  { name: 'TypeScript', icon: 'SiTypescript' },
  { name: 'Node.js', icon: 'SiNodedotjs' },
  { name: 'Python', icon: 'SiPython' },
  { name: 'OpenAI', icon: 'SiOpenai' },
  { name: 'LangChain', icon: 'SiLangchain' },
  { name: 'MongoDB', icon: 'SiMongodb' },
  { name: 'PostgreSQL', icon: 'SiPostgresql' },
  { name: 'AWS', icon: 'SiAmazon' },
  { name: 'Docker', icon: 'SiDocker' },
  { name: 'Tailwind CSS', icon: 'SiTailwindcss' },
  { name: 'GraphQL', icon: 'SiGraphql' },
  { name: 'Firebase', icon: 'SiFirebase' },
  { name: 'Flutter', icon: 'SiFlutter' },
  { name: 'Redux', icon: 'SiRedux' },
];

export function LogoMarquee() {
  return (
    <div className="relative">
      <p className="mb-8 text-center text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
        Trusted technologies I build with every day
      </p>
      <div className="marquee-mask relative">
        <Marquee pauseOnHover className="[--duration:36s]">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="group flex items-center gap-3 rounded-full border border-border/60 bg-card/40 px-5 py-2.5 backdrop-blur transition-colors hover:border-primary/40"
            >
              <Icon
                name={logo.icon}
                className="size-5 text-muted-foreground transition-colors group-hover:text-primary"
              />
              <span className="whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                {logo.name}
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
