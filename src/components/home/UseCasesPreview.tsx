"use client";

import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCases } from "@/data/use-cases";

export function UseCasesPreview() {
  const preview = useCases.slice(0, 3);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Use Cases"
          title="Problems I Solve"
          description="Every engagement starts with a business challenge. Here are common scenarios where my expertise delivers outsized value."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {preview.map((useCase, i) => (
            <motion.div
              key={useCase.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card group rounded-2xl p-6 transition-all hover:border-accent-purple/30 hover:glow-purple"
            >
              <div className="mb-4 flex items-center justify-between">
                <Badge variant="purple">{useCase.industry}</Badge>
                <TrendingUp size={18} className="text-accent-purple/50" />
              </div>

              <h3 className="text-lg font-semibold group-hover:text-accent-purple transition-colors">
                {useCase.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted line-clamp-3">
                {useCase.problem}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-card-border pt-4">
                {useCase.metrics.map((metric) => (
                  <div key={metric.label} className="text-center">
                    <div className="text-sm font-bold text-accent-purple">
                      {metric.value}
                    </div>
                    <div className="text-[10px] text-muted">{metric.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/use-cases"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent-purple hover:underline"
          >
            Explore all use cases <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
