import { ArrowUpRight, Github, Mail, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { contact } from "@/data/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { Socials } from "./Socials";

type Channel = {
  label: string;
  value: string;
  action: string;
  href: string;
  icon: LucideIcon;
  external: boolean;
};

const channels: Channel[] = [
  {
    label: "Email",
    value: contact.email,
    action: "Send an email",
    href: `mailto:${contact.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "Phone",
    value: contact.phoneDisplay,
    action: "Call now",
    href: contact.phoneHref,
    icon: Phone,
    external: false,
  },
  {
    label: "WhatsApp",
    value: contact.whatsappDisplay,
    action: "Chat on WhatsApp",
    href: contact.whatsappUrl,
    icon: MessageCircle,
    external: true,
  },
  {
    label: "GitHub",
    value: `@${contact.githubUsername}`,
    action: "View profile",
    href: contact.githubUrl,
    icon: Github,
    external: true,
  },
];

export function Contact() {
  return (
    <Section id="contact">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <Reveal>
          <div className="relative h-full overflow-hidden rounded-[2rem] bg-gradient-navy p-8 text-primary-foreground shadow-lift sm:p-12">
            <span aria-hidden className="blob -top-16 -right-16 size-72 bg-secondary/50" />
            <span aria-hidden className="blob -bottom-20 -left-10 size-60 bg-gold/30 [animation-delay:-7s]" />
            <div className="relative">
              <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">Contact</p>
              <h2 className="mt-5 text-3xl leading-tight font-bold sm:text-5xl">
                Let's build something{" "}
                <span className="font-display font-normal italic text-gold">remarkable.</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-primary-foreground/80">
                Have a website, an automation idea or a circuit that needs designing? Send a
                message and I'll get back to you.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-gold text-accent-foreground hover:shadow-glow"
                >
                  <MessageCircle className="size-4" /> Hire Me on WhatsApp
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="btn border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Mail className="size-4" /> Email Me
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {channels.map((c, i) => (
            <li key={c.label}>
              <Reveal delay={i * 80} className="h-full">
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card-elevated group flex h-full flex-col p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover:bg-gradient-brand group-hover:text-primary-foreground">
                      <c.icon className="size-5" />
                    </span>
                    <ArrowUpRight className="size-5 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
                  </div>
                  <p className="mt-6 text-xs font-bold tracking-[0.16em] text-gold uppercase">
                    {c.label}
                  </p>
                  <p className="mt-1.5 text-base font-bold break-all text-foreground">{c.value}</p>
                  <p className="mt-3 text-sm font-semibold text-primary">{c.action}</p>
                </a>
              </Reveal>
            </li>
          ))}
          <li className="sm:col-span-2">
            <Reveal delay={320}>
              <div className="card-elevated flex flex-wrap items-center justify-between gap-4 p-6 sm:p-7">
                <div>
                  <p className="text-xs font-bold tracking-[0.16em] text-gold uppercase">Follow</p>
                  <p className="mt-1.5 text-base font-bold text-foreground">
                    @{contact.githubUsername}
                  </p>
                </div>
                <Socials />
              </div>
            </Reveal>
          </li>
        </ul>
      </div>
    </Section>
  );
}
