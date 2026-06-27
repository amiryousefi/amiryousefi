"use client";

import Link from "next/link";
import { ArrowRight, Lightbulb, Target, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/PageHero";
import { Badge } from "@/components/ui/Badge";
import { PageScene } from "@/components/three/PageSceneLoader";
import { useCases } from "@/data/use-cases";
import { CTASection } from "@/components/home/CTASection";

export default function UseCasesPageClient() {
  return (
    <>
      <div className="relative">
        <PageScene />
        <PageHero
          eyebrow="Use Cases"
          title="Business Challenges, Technical Solutions"
          description="Explore real-world scenarios where strategic IT consulting delivers measurable business outcomes."
        />
      </div>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {useCases.map((useCase, i) => (
              <motion.article
                key={useCase.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-card overflow-hidden rounded-2xl"
              >
                <div className="grid lg:grid-cols-3">
                  <div className="border-b border-card-border p-8 lg:border-b-0 lg:border-r">
                    <Badge variant="purple" className="mb-4">
                      {useCase.industry}
                    </Badge>
                    <h2 className="text-xl font-bold">{useCase.title}</h2>

                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {useCase.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-lg bg-white/5 p-3 text-center"
                        >
                          <div className="text-lg font-bold gradient-text">
                            {metric.value}
                          </div>
                          <div className="text-[10px] text-muted">{metric.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {useCase.relatedServices.map((serviceId) => (
                        <Link key={serviceId} href={`/services#${serviceId}`}>
                          <Badge variant="cyan" className="cursor-pointer hover:bg-accent-cyan/20">
                            {serviceId.replace(/-/g, " ")}
                          </Badge>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6 p-8 lg:col-span-2">
                    <div className="flex gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-500/10">
                        <Lightbulb size={18} className="text-red-400" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">
                          The Problem
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {useCase.problem}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-cyan/10">
                        <Target size={18} className="text-accent-cyan" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">
                          The Approach
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {useCase.approach}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
                        <TrendingUp size={18} className="text-emerald-400" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">
                          The Outcome
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {useCase.outcome}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent-cyan hover:underline"
            >
              See related services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
