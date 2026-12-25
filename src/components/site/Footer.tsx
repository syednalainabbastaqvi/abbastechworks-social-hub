import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { contact, profile } from "@/data/site";
import { BrandMark, navLinks } from "./Header";
import { Socials } from "./Socials";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-border bg-card/60">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <BrandMark />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {profile.name} — {profile.title}. {profile.subtitle}.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-muted-foreground transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Get in touch</h2>
          <Socials className="mt-4" />
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 hover:text-primary">
                <Mail className="size-4" /> {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.phoneHref} className="inline-flex items-center gap-2 hover:text-primary">
                <Phone className="size-4" /> {contact.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.brand}. All rights reserved.
          </p>
          <p>Designed &amp; built by {profile.name}</p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href={contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed right-4 bottom-4 z-50 flex items-center gap-0 rounded-full bg-gradient-brand p-4 text-primary-foreground shadow-glow transition-all duration-500 hover:gap-2 hover:pr-6 sm:right-6 sm:bottom-6"
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 animate-ping rounded-full bg-secondary/40 [animation-duration:2.6s]"
      />
      <MessageCircle className="size-6" />
      <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-500 group-hover:max-w-40">
        Chat on WhatsApp
      </span>
    </a>
  );
}
