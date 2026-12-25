import { BookOpen, Briefcase, CircuitBoard, Code2, GraduationCap, Workflow, type LucideIcon } from "lucide-react";
import { education, experience } from "@/data/site";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

const areaIcons: Record<string, LucideIcon> = {
  "Web Development": Code2,
  "AI Automation": Workflow,
  "PCB Designing": CircuitBoard,
};

export function Education() {
  return (
    <Section id="education" className="bg-gradient-soft">
      <SectionHeading eyebrow="Education" title="Where I'm" accent="studying." />
      <Reveal>
        <article className="card-elevated grid gap-6 overflow-hidden p-8 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-10">
          <span className="grid size-16 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow">
            <GraduationCap className="size-8" />
          </span>
          <div className="min-w-0">
            <h3 className="text-xl font-bold text-foreground sm:text-2xl">{education.degree}</h3>
            <p className="mt-2 text-base text-muted-foreground">{education.institution}</p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-4 py-2 text-sm font-semibold text-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {education.status}
          </span>
        </article>
      </Reveal>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Project-based"
        accent="experience."
        description="Each area below is labelled so it's clear what is learning and practice, and what is professional client work."
      />
      <ol className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[1.35rem] before:w-px before:bg-border sm:before:left-7">
        {experience.map((e, i) => {
          const Icon = areaIcons[e.area] ?? Code2;
          const KindIcon = e.kind === "Professional" ? Briefcase : BookOpen;
          return (
            <li key={e.area} className="relative pl-14 sm:pl-20">
              <span className="absolute top-6 left-0 grid size-11 place-items-center rounded-full border-4 border-background bg-gradient-brand text-primary-foreground sm:size-14">
                <Icon className="size-5" />
              </span>
              <Reveal delay={i * 100}>
                <article className="card-elevated p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-xl font-bold text-foreground">{e.area}</h3>
                    <span
                      className={
                        e.kind === "Professional"
                          ? "inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1.5 text-xs font-bold text-foreground"
                          : "inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary"
                      }
                    >
                      <KindIcon className="size-3.5" />
                      {e.kind}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {e.summary}
                  </p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
                    {e.activities.map((a) => (
                      <li
                        key={a}
                        className="rounded-xl border border-border bg-background px-4 py-3 text-sm leading-snug text-foreground"
                      >
                        {a}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
