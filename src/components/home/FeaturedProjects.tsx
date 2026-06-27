"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section className="border-y border-card-border bg-white/[0.02] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Featured Projects"
          description="Real-world engagements delivering measurable business impact across industries."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {featured.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group glass-card flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-accent-cyan/10 via-accent-indigo/10 to-accent-purple/10">
                <div className="absolute inset-0 grid-bg opacity-50" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl font-bold text-white/5">
                    {project.year}
                  </span>
                </div>
                <div className="absolute top-4 left-4">
                  <Badge variant="cyan">{project.industry}</Badge>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold group-hover:text-accent-cyan transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{project.client}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>

                <ul className="mt-4 space-y-1">
                  {project.results.slice(0, 2).map((result) => (
                    <li key={result} className="flex items-start gap-2 text-xs text-muted">
                      <span className="mt-0.5 h-1 w-1 shrink-0 rounded-full bg-accent-cyan/60" />
                      {result}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-card-border bg-white/5 px-6 py-3 text-sm font-medium transition-all hover:border-accent-cyan/30 hover:bg-white/10"
          >
            View all projects <ExternalLink size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
