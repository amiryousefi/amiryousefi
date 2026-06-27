"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { HeroScene } from "@/components/three/HeroSceneLoader";
import { Button } from "@/components/ui/Button";
import { siteConfig, stats } from "@/data/site";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <HeroScene />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.08),transparent_50%)]" />

      <div className="relative mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-cyan/20 bg-accent-cyan/5 px-4 py-1.5 text-sm text-accent-cyan">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-cyan" />
            {siteConfig.yearsExperience} Years of IT Excellence
          </span>

          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            <span className="gradient-text">{siteConfig.name}</span>
            <br />
            <span className="text-foreground">{siteConfig.title}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            {siteConfig.tagline}. I help enterprises navigate cloud, DevOps,
            security, and data challenges with clarity and measurable results.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/services">
              Explore Services
              <ArrowRight size={16} />
            </Button>
            <Button href="/projects" variant="secondary">
              View Projects
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 grid grid-cols-2 gap-6 sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-xl p-4 text-center glow-cyan"
            >
              <div className="text-2xl font-bold gradient-text sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-muted sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <Link
          href="#services-preview"
          className="flex flex-col items-center gap-1 text-muted transition-colors hover:text-foreground"
        >
          <span className="text-xs">Scroll to explore</span>
          <ChevronDown size={20} className="animate-bounce" />
        </Link>
      </motion.div>
    </section>
  );
}
