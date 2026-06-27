"use client";

import {
  Cloud,
  GitBranch,
  Shield,
  Database,
  Sparkles,
  Users,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/PageHero";
import { PageScene } from "@/components/three/PageSceneLoader";
import { services } from "@/data/services";
import { CTASection } from "@/components/home/CTASection";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  cloud: Cloud,
  "git-branch": GitBranch,
  shield: Shield,
  database: Database,
  sparkles: Sparkles,
  users: Users,
};

export default function ServicesPageClient() {
  return (
    <>
      <div className="relative">
        <PageScene />
        <PageHero
          eyebrow="Services"
          title="Consulting Services"
          description="Comprehensive IT consulting services designed to solve complex technology challenges and accelerate your business outcomes."
        />
      </div>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon] ?? Cloud;
              return (
                <motion.article
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card scroll-mt-24 rounded-2xl p-8"
                >
                  <div className="mb-6 flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20">
                      <Icon size={28} className="text-accent-cyan" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">{service.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent-cyan">
                        Capabilities
                      </h3>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm text-muted"
                          >
                            <CheckCircle2
                              size={14}
                              className="mt-0.5 shrink-0 text-accent-cyan"
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent-purple">
                        Deliverables
                      </h3>
                      <ul className="space-y-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-muted"
                          >
                            <CheckCircle2
                              size={14}
                              className="mt-0.5 shrink-0 text-accent-purple"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
