import { Facebook, Github, Instagram, Linkedin, Twitter, type LucideIcon } from "lucide-react";
import { socials } from "@/data/site";
import { cn } from "@/lib/utils";

const icons: Record<(typeof socials)[number]["name"], LucideIcon> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Instagram: Instagram,
  Facebook: Facebook,
  X: Twitter,
};

export function Socials({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2.5", className)}>
      {socials.map((s) => {
        const Icon = icons[s.name];
        return (
          <li key={s.name}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              className="grid size-11 place-items-center rounded-full border border-border bg-card text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary"
            >
              <Icon className="size-[18px]" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
