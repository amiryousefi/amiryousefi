"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";

export function CTASection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-card-border"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/10 via-accent-indigo/10 to-accent-purple/10" />
          <div className="absolute inset-0 grid-bg opacity-30" />

          <div className="relative px-8 py-16 text-center sm:px-16 sm:py-20">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Ready to Transform Your{" "}
              <span className="gradient-text">Technology Stack</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Whether you need strategic guidance, hands-on architecture, or a
              fractional technical leader — let&apos;s discuss how I can help
              achieve your goals.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent-cyan via-accent-indigo to-accent-purple px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                <Mail size={16} />
                Schedule a Consultation
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-card-border bg-white/5 px-6 py-3 text-sm font-medium transition-all hover:bg-white/10"
              >
                Browse Services <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
