import { about, profile } from "@/data/site";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="About me" title="Engineering mindset," accent="creative build." />
          <Reveal>
            <dl className="grid grid-cols-2 gap-3">
              {about.highlights.map((h) => (
                <div key={h.label} className="card-elevated rounded-2xl p-5">
                  <dt className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    {h.label}
                  </dt>
                  <dd className="mt-2 text-sm font-bold text-foreground sm:text-base">{h.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal delay={120} className="space-y-5 lg:pt-10">
          {about.paragraphs.map((p, i) => (
            <p
              key={p}
              className={
                i === 0
                  ? "text-xl leading-relaxed font-medium text-foreground sm:text-2xl"
                  : "text-base leading-relaxed text-muted-foreground sm:text-lg"
              }
            >
              {p}
            </p>
          ))}
          <p className="border-l-2 border-gold pl-5 font-display text-2xl text-foreground italic">
            — {profile.name}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
