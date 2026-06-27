"use client";

import { useState } from "react";
import {
  BookOpen,
  FileText,
  Mic,
  Presentation,
  ExternalLink,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/PageHero";
import { Badge } from "@/components/ui/Badge";
import { PageScene } from "@/components/three/PageSceneLoader";
import { publications, type Publication } from "@/data/publications";
import { cn } from "@/lib/utils";

const typeIcons: Record<Publication["type"], React.ComponentType<{ size?: number; className?: string }>> = {
  article: FileText,
  whitepaper: BookOpen,
  talk: Presentation,
  podcast: Mic,
  book: BookOpen,
};

const types = ["All", ...Array.from(new Set(publications.map((p) => p.type)))];

function formatDate(dateStr: string) {
  const [year, month] = dateStr.split("-");
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${months[parseInt(month, 10) - 1]} ${year}`;
}

export default function PublicationsPageClient() {
  const [typeFilter, setTypeFilter] = useState("All");
  const filtered =
    typeFilter === "All"
      ? publications
      : publications.filter((p) => p.type === typeFilter);

  const featured = publications.filter((p) => p.featured);

  return (
    <>
      <div className="relative">
        <PageScene />
        <PageHero
          eyebrow="Publications"
          title="Articles, Talks & Research"
          description="Thought leadership on cloud architecture, platform engineering, security, and the evolving landscape of enterprise technology."
        />
      </div>

      <section className="border-b border-card-border bg-white/[0.02] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 flex items-center gap-2 text-lg font-semibold">
            <Star size={18} className="text-accent-cyan" />
            Featured Publications
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((pub, i) => {
              const Icon = typeIcons[pub.type];
              return (
                <motion.a
                  key={pub.id}
                  href={pub.link}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group glass-card rounded-xl p-6 transition-all hover:border-accent-cyan/30"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <Icon size={16} className="text-accent-cyan" />
                    <Badge variant="cyan">{pub.type}</Badge>
                  </div>
                  <h3 className="font-semibold group-hover:text-accent-cyan transition-colors">
                    {pub.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted line-clamp-2">{pub.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted">
                    <span>{pub.venue}</span>
                    <span>{formatDate(pub.date)}</span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap gap-2">
            {types.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTypeFilter(type)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm capitalize transition-all",
                  typeFilter === type
                    ? "bg-gradient-to-r from-accent-cyan to-accent-indigo text-white"
                    : "border border-card-border text-muted hover:border-accent-cyan/30 hover:text-foreground"
                )}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filtered.map((pub, i) => {
              const Icon = typeIcons[pub.type];
              return (
                <motion.a
                  key={pub.id}
                  href={pub.link}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="group flex items-start gap-4 glass-card rounded-xl p-5 transition-all hover:border-accent-cyan/20"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5">
                    <Icon size={18} className="text-muted group-hover:text-accent-cyan transition-colors" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold group-hover:text-accent-cyan transition-colors">
                        {pub.title}
                      </h3>
                      <Badge className="capitalize">{pub.type}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted line-clamp-1">{pub.excerpt}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted">
                      <span>{pub.venue}</span>
                      <span>·</span>
                      <span>{formatDate(pub.date)}</span>
                      {pub.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-accent-cyan/60">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ExternalLink
                    size={16}
                    className="shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
