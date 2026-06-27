"use client";

import { ShoppingBag, Star, Clock, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/PageHero";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PageScene } from "@/components/three/PageSceneLoader";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

const statusConfig = {
  available: { label: "Available", variant: "success" as const, icon: Zap },
  beta: { label: "Beta", variant: "warning" as const, icon: Star },
  "coming-soon": { label: "Coming Soon", variant: "default" as const, icon: Clock },
};

export default function ProductsPageClient() {
  return (
    <>
      <div className="relative">
        <PageScene />
        <PageHero
          eyebrow="Products"
          title="Tools & Digital Products"
          description="Ready-to-use assessment kits, architecture templates, and advisory packages to accelerate your technology initiatives."
        />
      </div>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => {
              const status = statusConfig[product.status];
              const StatusIcon = status.icon;

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className={cn(
                    "glass-card flex flex-col rounded-2xl p-6",
                    product.status === "coming-soon" && "opacity-75"
                  )}
                >
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20">
                      <ShoppingBag size={22} className="text-accent-cyan" />
                    </div>
                    <Badge variant={status.variant}>
                      <StatusIcon size={10} className="mr-1" />
                      {status.label}
                    </Badge>
                  </div>

                  <Badge className="mb-3 w-fit">{product.category}</Badge>
                  <h2 className="text-lg font-bold">{product.title}</h2>
                  <p className="mt-1 text-sm text-accent-cyan">{product.tagline}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {product.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {product.features.slice(0, 3).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs text-muted"
                      >
                        <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent-purple" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between border-t border-card-border pt-4">
                    <span className="text-lg font-bold gradient-text">
                      {product.pricing}
                    </span>
                    {product.status !== "coming-soon" && (
                      <Button variant="secondary" className="px-4 py-2 text-xs">
                        Learn More
                      </Button>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
