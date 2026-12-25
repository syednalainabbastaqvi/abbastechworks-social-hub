import { Link } from "@tanstack/react-router";
import { ArrowRight, CircuitBoard, Code2, GraduationCap, Sparkles, Workflow } from "lucide-react";
import { profile, WHATSAPP_URL } from "@/data/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-traces" />
      <div aria-hidden className="blob -top-20 -left-24 size-96 bg-secondary/40" />
      <div aria-hidden className="blob top-40 -right-20 size-[28rem] bg-primary/25 [animation-delay:-6s]" />
      <div aria-hidden className="blob bottom-0 left-1/3 size-72 bg-gold/25 [animation-delay:-11s]" />

      <div className="container-site relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-primary">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {profile.brand} · Available for freelance projects
          </span>

          <h1 className="mt-7 text-[2.6rem] leading-[1.05] font-extrabold text-foreground sm:text-6xl lg:text-[4.25rem]">
            Syed Nalain{" "}
            <span className="font-display font-normal italic text-gradient animate-gradient">
              Abbas Taqvi
            </span>
          </h1>

          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-base font-semibold text-foreground sm:text-lg">
            {profile.roles.map((r, i) => (
              <span key={r} className="flex items-center gap-3">
                {i > 0 ? <span aria-hidden className="hidden h-4 w-px bg-gold sm:block" /> : null}
                {r}
              </span>
            ))}
          </p>

          <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-primary">
            <GraduationCap className="size-4" />
            {profile.subtitle}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/projects" className="btn btn-brand">
              View Projects <ArrowRight className="size-4" />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Contact Me
            </Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              <Sparkles className="size-4" /> Hire Me
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm animate-in fade-in zoom-in-95 duration-1000 lg:max-w-md">
          <div className="animate-float">
            <div className="portrait-ring mx-auto aspect-square w-[78%]">
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width={640}
                height={640}
                fetchPriority="high"
                decoding="async"
                className="size-full rounded-full border-4 border-card bg-card object-cover object-top"
              />
            </div>
          </div>

          <div className="glass animate-float-slow absolute top-4 -left-1 flex items-center gap-2.5 rounded-2xl px-4 py-3 sm:left-0">
            <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
              <Code2 className="size-[18px]" />
            </span>
            <span className="text-sm font-semibold text-foreground">Web Development</span>
          </div>
          <div className="glass animate-float absolute top-1/2 -right-1 flex items-center gap-2.5 rounded-2xl px-4 py-3 [animation-delay:-2s] sm:right-0">
            <span className="grid size-9 place-items-center rounded-xl bg-secondary/15 text-primary">
              <Workflow className="size-[18px]" />
            </span>
            <span className="text-sm font-semibold text-foreground">AI Automation</span>
          </div>
          <div className="glass animate-float-slow absolute bottom-2 left-6 flex items-center gap-2.5 rounded-2xl px-4 py-3 [animation-delay:-4s]">
            <span className="grid size-9 place-items-center rounded-xl bg-gold/20 text-foreground">
              <CircuitBoard className="size-[18px]" />
            </span>
            <span className="text-sm font-semibold text-foreground">PCB Design</span>
          </div>
        </div>
      </div>
    </section>
  );
}
