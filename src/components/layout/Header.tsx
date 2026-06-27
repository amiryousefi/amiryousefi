"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig, navItems } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-card-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent-cyan via-accent-indigo to-accent-purple">
            <span className="text-sm font-bold text-white">
              {siteConfig.name.charAt(0)}
            </span>
          </div>
          <div className="hidden sm:block">
            <span className="text-sm font-semibold text-foreground">
              {siteConfig.name}
            </span>
            <span className="block text-xs text-muted">{siteConfig.title}</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm transition-colors",
                pathname === item.href
                  ? "bg-white/10 text-foreground"
                  : "text-muted hover:bg-white/5 hover:text-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={`mailto:${siteConfig.email}`}
            className="hidden rounded-lg bg-gradient-to-r from-accent-cyan via-accent-indigo to-accent-purple px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 sm:inline-block"
          >
            Get in Touch
          </Link>
          <button
            type="button"
            className="rounded-lg p-2 text-muted hover:bg-white/5 hover:text-foreground lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-card-border bg-background/95 px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm transition-colors",
                  pathname === item.href
                    ? "bg-white/10 text-foreground"
                    : "text-muted hover:bg-white/5 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={`mailto:${siteConfig.email}`}
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-lg bg-gradient-to-r from-accent-cyan via-accent-indigo to-accent-purple px-4 py-2.5 text-center text-sm font-medium text-white"
            >
              Get in Touch
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
