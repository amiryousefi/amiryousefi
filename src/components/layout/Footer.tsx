import Link from "next/link";
import { Code2, UserRound, Mail, MapPin } from "lucide-react";
import { siteConfig, navItems } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-card-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent-cyan via-accent-indigo to-accent-purple">
                <span className="text-sm font-bold text-white">
                  {siteConfig.name.charAt(0)}
                </span>
              </div>
              <div>
                <span className="font-semibold">{siteConfig.name}</span>
                <span className="block text-sm text-muted">{siteConfig.title}</span>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} className="text-accent-cyan" />
                {siteConfig.location}
              </span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <Mail size={14} className="text-accent-cyan" />
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Navigation
            </h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-accent-cyan"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Connect
            </h3>
            <div className="flex gap-3">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-card-border text-muted transition-all hover:border-accent-cyan/50 hover:text-accent-cyan"
                aria-label="LinkedIn"
              >
                <UserRound size={18} />
              </a>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-card-border text-muted transition-all hover:border-accent-cyan/50 hover:text-accent-cyan"
                aria-label="GitHub"
              >
                <Code2 size={18} />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-card-border text-muted transition-all hover:border-accent-cyan/50 hover:text-accent-cyan"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-card-border pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Built with Next.js · Tailwind CSS · Three.js
          </p>
        </div>
      </div>
    </footer>
  );
}
