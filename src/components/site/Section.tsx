import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("relative py-20 sm:py-28", className)}>
      <div className="container-site">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={cn("mb-12 max-w-2xl sm:mb-16", align === "center" && "mx-auto text-center")}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-5xl">
        {title}{" "}
        {accent ? (
          <span className="font-display font-normal italic text-gradient">{accent}</span>
        ) : null}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

/** Top-of-page banner used on the inner pages. */
export function PageHeader({
  eyebrow,
  title,
  accent,
  description,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
}) {
  return (
    <header className="relative overflow-hidden pt-36 pb-6 sm:pt-44">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-traces" />
      <div aria-hidden className="blob -top-24 right-0 size-80 bg-secondary/40" />
      <div className="container-site relative">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-5 text-4xl font-bold text-foreground sm:text-6xl">
            {title}{" "}
            {accent ? (
              <span className="font-display font-normal italic text-gradient">{accent}</span>
            ) : null}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{description}</p>
        </Reveal>
      </div>
    </header>
  );
}
