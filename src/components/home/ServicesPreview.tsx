"use client";

import Link from "next/link";
import {
  Cloud,
  GitBranch,
  Shield,
  Database,
  Sparkles,
  Users,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  cloud: Cloud,
  "git-branch": GitBranch,
  shield: Shield,
  database: Database,
  sparkles: Sparkles,
  users: Users,
};

export function ServicesPreview() {
  const preview = services.slice(0, 3);

  return (
    <section id="services-preview" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What I Do"
          title="Services That Drive Results"
          description="From cloud architecture to fractional CTO leadership — tailored consulting for every stage of your technology journey."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {preview.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Cloud;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href="/services"
                  className="group glass-card flex h-full flex-col rounded-2xl p-6 transition-all hover:border-accent-cyan/30 hover:glow-cyan"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20">
                    <Icon size={24} className="text-accent-cyan" />
                  </div>
                  <h3 className="text-lg font-semibold group-hover:text-accent-cyan transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm text-accent-cyan opacity-0 transition-opacity group-hover:opacity-100">
                    Learn more <ArrowRight size={14} />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent-cyan hover:underline"
          >
            View all services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
