import { CircuitBoard, Code2, ExternalLink, Github, Workflow, type LucideIcon } from "lucide-react";
import { projects, type Project } from "@/data/site";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

const categoryIcons: Record<Project["category"], LucideIcon> = {
  Web: Code2,
  "AI Automation": Workflow,
  PCB: CircuitBoard,
};

function ProjectCard({ project }: { project: Project }) {
  const Icon = categoryIcons[project.category];
  return (
    <article className="card-elevated group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-navy">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="relative grid size-full place-items-center transition-transform duration-700 group-hover:scale-105">
            <span aria-hidden className="absolute inset-0 animate-gradient bg-gradient-brand opacity-60" />
            <span aria-hidden className="absolute inset-0 grid-traces opacity-60" />
            <Icon className="relative size-16 text-primary-foreground/90" strokeWidth={1.25} />
          </div>
        )}
        <span className="glass absolute top-4 left-4 rounded-full px-3 py-1.5 text-xs font-bold text-foreground">
          {project.category}
        </span>
        <span
          className={
            project.status === "Coming soon"
              ? "absolute top-4 right-4 rounded-full bg-gold px-3 py-1.5 text-xs font-bold text-accent-foreground"
              : "absolute top-4 right-4 rounded-full bg-card px-3 py-1.5 text-xs font-bold text-primary"
          }
        >
          {project.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.technologies.map((t) => (
            <li
              key={t}
              className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-foreground"
            >
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-brand px-4 py-3 text-sm"
            >
              <ExternalLink className="size-4" /> Live Demo
            </a>
          ) : (
            <span aria-disabled className="btn btn-disabled px-4 py-3 text-sm">
              <ExternalLink className="size-4" /> Demo soon
            </span>
          )}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline px-4 py-3 text-sm"
            >
              <Github className="size-4" /> GitHub
            </a>
          ) : (
            <span aria-disabled className="btn btn-disabled px-4 py-3 text-sm">
              <Github className="size-4" /> Code soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" className="bg-gradient-soft">
      <SectionHeading
        eyebrow="Projects"
        title="Selected"
        accent="work."
        description="A growing collection of what I'm building. New projects are added here as they are completed."
      />
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={(i % 3) * 100} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
