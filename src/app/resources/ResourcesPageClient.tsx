"use client";

import { useState } from "react";
import {
  BookOpen,
  FileText,
  Wrench,
  CheckSquare,
  Video,
  GraduationCap,
  Download,
  ExternalLink,
} from "lucide-react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/PageHero";
import { Badge } from "@/components/ui/Badge";
import { PageScene } from "@/components/three/PageSceneLoader";
import { resources, type Resource } from "@/data/resources";
import { cn } from "@/lib/utils";

const typeIcons: Record<Resource["type"], React.ComponentType<{ size?: number; className?: string }>> = {
  guide: BookOpen,
  template: FileText,
  tool: Wrench,
  checklist: CheckSquare,
  video: Video,
  course: GraduationCap,
};

const categories = ["All", ...Array.from(new Set(resources.map((r) => r.category)))];

export default function ResourcesPageClient() {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const filtered =
    categoryFilter === "All"
      ? resources
      : resources.filter((r) => r.category === categoryFilter);

  return (
    <>
      <div className="relative">
        <PageScene />
        <PageHero
          eyebrow="Resources"
          title="Free & Premium Resources"
          description="Guides, templates, tools, and courses to help your team build better technology — curated from 15 years of consulting experience."
        />
      </div>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm transition-all",
                  categoryFilter === cat
                    ? "bg-gradient-to-r from-accent-cyan to-accent-indigo text-white"
                    : "border border-card-border text-muted hover:border-accent-cyan/30 hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((resource, i) => {
              const Icon = typeIcons[resource.type];
              return (
                <motion.a
                  key={resource.id}
                  href={resource.link}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="group glass-card flex flex-col rounded-xl p-5 transition-all hover:border-accent-cyan/30 hover:glow-cyan"
                >
                  <div className="mb-3 flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-cyan/10">
                      <Icon size={18} className="text-accent-cyan" />
                    </div>
                    <div className="flex gap-1.5">
                      <Badge variant={resource.free ? "success" : "purple"}>
                        {resource.free ? "Free" : "Premium"}
                      </Badge>
                      <Badge>{resource.type}</Badge>
                    </div>
                  </div>

                  <h3 className="font-semibold group-hover:text-accent-cyan transition-colors">
                    {resource.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted line-clamp-2">
                    {resource.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {resource.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] text-muted/70"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <span className="flex items-center gap-1 text-xs text-accent-cyan opacity-0 transition-opacity group-hover:opacity-100">
                      {resource.free ? (
                        <>
                          <Download size={12} /> Get
                        </>
                      ) : (
                        <>
                          <ExternalLink size={12} /> View
                        </>
                      )}
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
