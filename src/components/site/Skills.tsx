import {
  Bot,
  Braces,
  CircuitBoard,
  Cpu,
  FileCode2,
  Palette,
  Binary,
  Terminal,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { skills } from "@/data/site";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

const icons: Record<string, LucideIcon> = {
  HTML: FileCode2,
  CSS: Palette,
  JavaScript: Braces,
  "AI Automation": Bot,
  n8n: Workflow,
  "PCB Designing": CircuitBoard,
  "Schematic Designing": Zap,
  "C++": Terminal,
  Python: Binary,
  "AVR Assembly": Cpu,
};

export function Skills() {
  return (
    <Section id="skills" className="bg-gradient-soft">
      <SectionHeading
        eyebrow="Skills"
        title="A toolkit that spans"
        accent="software and hardware."
        description="The languages, tools and disciplines I work with across web, automation and electronics."
      />
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {skills.map((s, i) => {
          const Icon = icons[s.name] ?? Braces;
          return (
            <li key={s.name}>
              <Reveal delay={(i % 5) * 70} className="h-full">
                <div className="card-elevated group h-full overflow-hidden p-5 sm:p-6">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-brand transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover:rotate-6 group-hover:bg-gradient-brand group-hover:text-primary-foreground">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-foreground">{s.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{s.note}</p>
                  <p className="mt-4 text-[0.65rem] font-bold tracking-[0.16em] text-gold uppercase">
                    {s.group}
                  </p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
