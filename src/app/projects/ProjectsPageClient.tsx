"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/PageHero";
import { Badge } from "@/components/ui/Badge";
import { PageScene } from "@/components/three/PageSceneLoader";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

const industries = ["All", ...Array.from(new Set(projects.map((p) => p.industry)))];

export default function ProjectsPageClient() {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.industry === filter);

  return (
    <>
      <div className="relative">
        <PageScene />
        <PageHero
          eyebrow="Portfolio"
          title="Projects & Case Studies"
          description="A selection of engagements showcasing architecture, migration, platform engineering, and digital transformation work."
        />
      </div>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap gap-2">
            {industries.map((industry) => (
              <button
                key={industry}
                type="button"
                onClick={() => setFilter(industry)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm transition-all",
                  filter === industry
                    ? "bg-gradient-to-r from-accent-cyan to-accent-indigo text-white"
                    : "border border-card-border text-muted hover:border-accent-cyan/30 hover:text-foreground"
                )}
              >
                {industry}
              </button>
            ))}
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card overflow-hidden rounded-2xl"
              >
                <div className="relative h-40 bg-gradient-to-br from-accent-cyan/10 via-accent-indigo/5 to-accent-purple/10">
                  <div className="absolute inset-0 grid-bg opacity-40" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge variant="cyan">{project.industry}</Badge>
                    {project.featured && <Badge variant="purple">Featured</Badge>}
                  </div>
                  <div className="absolute bottom-4 right-4 text-4xl font-bold text-white/10">
                    {project.year}
                  </div>
                </div>

                <div className="p-6">
                  <h2 className="text-xl font-bold">{project.title}</h2>
                  <p className="mt-1 text-sm text-accent-cyan">{project.client}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <div className="mt-6 space-y-4">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Challenge
                      </h3>
                      <p className="mt-1 text-sm text-muted">{project.challenge}</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Solution
                      </h3>
                      <p className="mt-1 text-sm text-muted">{project.solution}</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-accent-cyan">
                        Results
                      </h3>
                      <ul className="mt-2 space-y-1">
                        {project.results.map((result) => (
                          <li
                            key={result}
                            className="flex items-start gap-2 text-sm text-muted"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-cyan" />
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-card-border pt-4">
                    {project.technologies.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
