"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { PRODUCTS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/motion";
import { cn } from "@/lib/utils";

function ProductMockup({
  name,
  gradient,
}: {
  name: string;
  gradient: string;
}) {
  return (
    <div
      className={cn(
        "relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-[#0a0f1a]",
        "before:absolute before:inset-0 before:bg-gradient-to-br",
        gradient
      )}
    >
      <div className="absolute inset-4 rounded-lg border border-white/[0.06] bg-[#030712]/60 backdrop-blur-sm">
        <div className="flex h-full flex-col p-4">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-red-400/60" />
            <div className="h-2 w-2 rounded-full bg-yellow-400/60" />
            <div className="h-2 w-2 rounded-full bg-green-400/60" />
          </div>
          <div className="mt-6 flex flex-1 flex-col items-center justify-center gap-3">
            <div className="h-12 w-12 rounded-2xl border border-white/10 bg-white/5" />
            <p className="text-sm font-medium text-slate-400">{name}</p>
            <p className="text-xs text-slate-600">Product mockup</p>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(34,211,238,0.08),transparent_60%)]" />
    </div>
  );
}

export function ProductsSection() {
  return (
    <section id="products" className="relative py-28 sm:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_30%_at_50%_0%,rgba(139,92,246,0.06),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Products"
          title="Products Built by Auxora"
          description="Real software ventures — designed, built, and launched by our AI-native product lab."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid gap-8 lg:grid-cols-2"
        >
          {PRODUCTS.map((product) => (
            <motion.article
              key={product.name}
              variants={staggerItem}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-xl"
            >
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-700 group-hover:opacity-100",
                  product.gradient
                )}
              />
              <div className="relative p-6 sm:p-8">
                <ProductMockup
                  name={product.name}
                  gradient={product.gradient}
                />

                <div className="mt-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-semibold text-white">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-cyan-400/80">
                        {product.tagline}
                      </p>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4 text-slate-300" />
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-400">
                    {product.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {product.themes.map((theme) => (
                      <span
                        key={theme}
                        className="rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1 text-xs text-slate-400"
                      >
                        {theme}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
