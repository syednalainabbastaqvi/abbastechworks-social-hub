import {
  ArrowUpRight,
  Bot,
  Check,
  CircuitBoard,
  Globe,
  MessagesSquare,
  UserSquare2,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { services, WHATSAPP_URL } from "@/data/site";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

const icons: Record<string, LucideIcon> = {
  "Website Development": Globe,
  "Portfolio Website Development": UserSquare2,
  "AI Automation": Bot,
  "AI Chatbot Development": MessagesSquare,
  "Workflow Automation": Workflow,
  "PCB Designing": CircuitBoard,
  "Circuit Designing": Zap,
};

export function Services() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="Services"
        title="What I can"
        accent="build for you."
        description="From a polished website to an automated workflow or a production-ready board — pick what you need, or combine them."
      />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = icons[s.title] ?? Globe;
          return (
            <li key={s.title}>
              <Reveal delay={(i % 3) * 90} className="h-full">
                <article className="card-elevated group flex h-full flex-col p-7">
                  <div className="flex items-start justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow">
                      <Icon className="size-6" />
                    </span>
                    <span className="font-display text-4xl text-border italic transition-colors duration-500 group-hover:text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-foreground">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-border pt-5">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-sm text-foreground">
                        <Check className="size-4 shrink-0 text-primary" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          );
        })}
        <li className="sm:col-span-2 lg:col-span-2">
          <Reveal delay={90} className="h-full">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-navy p-8 text-primary-foreground shadow-lift sm:p-10"
            >
              <span aria-hidden className="blob -top-10 -right-10 size-56 bg-secondary/50" />
              <p className="relative text-xs font-bold tracking-[0.18em] text-gold uppercase">
                Have something in mind?
              </p>
              <p className="relative mt-6 max-w-md text-2xl leading-snug font-bold sm:text-3xl">
                Tell me about your project and{" "}
                <span className="font-display font-normal italic">let's shape it together.</span>
              </p>
              <span className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                Start a conversation on WhatsApp
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </a>
          </Reveal>
        </li>
      </ul>
    </Section>
  );
}
