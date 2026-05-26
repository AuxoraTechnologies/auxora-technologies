"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Flame,
  MapPin,
  Trophy,
  Users,
  Train,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/motion";
import { cn } from "@/lib/utils";

function CicoMockup() {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-emerald-400/80">
            Today&apos;s streak
          </p>
          <p className="text-lg font-semibold text-white">12 days</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/20">
          <Flame className="h-4 w-4 text-emerald-400" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {["Mon", "Tue", "Wed"].map((day, i) => (
          <div
            key={day}
            className={cn(
              "rounded-lg border px-2 py-2 text-center",
              i < 2
                ? "border-emerald-500/30 bg-emerald-500/10"
                : "border-white/10 bg-white/[0.03]"
            )}
          >
            <p className="text-[9px] text-slate-500">{day}</p>
            <p className="mt-0.5 text-xs font-medium text-white">
              {i < 2 ? "✓" : "·"}
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2">
        <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2">
          <Trophy className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
          <p className="text-[11px] text-slate-300">Group challenge · Week 4</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2">
          <Users className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          <p className="text-[11px] text-slate-300">6 friends checked in</p>
        </div>
      </div>
    </div>
  );
}

function RoomsMockup() {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <div className="flex items-center gap-2 rounded-lg border border-violet-500/20 bg-violet-500/10 px-3 py-2">
        <Train className="h-3.5 w-3.5 shrink-0 text-violet-300" />
        <p className="text-[11px] text-slate-300">Near Admiralty · MTR 3 min</p>
      </div>
      <div className="space-y-2">
        {[
          { area: "Causeway Bay", price: "HK$6,800" },
          { area: "Quarry Bay", price: "HK$5,200" },
        ].map((listing) => (
          <div
            key={listing.area}
            className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2.5"
          >
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" />
              <div>
                <p className="text-xs font-medium text-white">{listing.area}</p>
                <p className="text-[10px] text-slate-500">Flatshare · Verified</p>
              </div>
            </div>
            <p className="text-[11px] font-medium text-cyan-300">{listing.price}</p>
          </div>
        ))}
      </div>
      <div className="mt-auto rounded-lg border border-dashed border-white/10 bg-white/[0.02] px-3 py-2 text-center">
        <p className="text-[10px] text-slate-500">Map · Listings · Local discovery</p>
      </div>
    </div>
  );
}

function ProductMockup({
  variant,
  gradient,
}: {
  variant: "cico" | "rooms";
  gradient: string;
}) {
  return (
    <div
      className={cn(
        "relative flex aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0a0f1a]",
        "before:absolute before:inset-0 before:bg-gradient-to-br",
        gradient
      )}
    >
      <div className="absolute inset-4 overflow-hidden rounded-lg border border-white/[0.06] bg-[#030712]/80 backdrop-blur-sm">
        <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5">
          <div className="h-2 w-2 rounded-full bg-red-400/60" />
          <div className="h-2 w-2 rounded-full bg-yellow-400/60" />
          <div className="h-2 w-2 rounded-full bg-green-400/60" />
          <span className="ml-2 truncate text-[10px] text-slate-500">
            {variant === "cico" ? "cicotracker.com" : "852rooms.com"}
          </span>
        </div>
        <div className="h-[calc(100%-2.25rem)]">
          {variant === "cico" ? <CicoMockup /> : <RoomsMockup />}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(34,211,238,0.08),transparent_60%)]" />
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
          description="Real software ventures for real users — fitness, marketplaces, and more. Built and launched by our product lab using AI-assisted development tools like Cursor."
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
                <a
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                  aria-label={`Visit ${product.name} at ${product.domain}`}
                >
                  <ProductMockup
                    variant={product.variant}
                    gradient={product.gradient}
                  />
                </a>

                <div className="mt-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-2xl font-semibold text-white">
                          {product.name}
                        </h3>
                        <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald-400">
                          Live
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-cyan-400/80">
                        {product.tagline}
                      </p>
                      <a
                        href={product.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-xs text-slate-500 transition-colors hover:text-cyan-400"
                      >
                        {product.domain}
                      </a>
                    </div>
                    <a
                      href={product.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 opacity-60 transition-all duration-300 group-hover:border-cyan-500/30 group-hover:bg-cyan-500/10 group-hover:opacity-100"
                      aria-label={`Open ${product.name}`}
                    >
                      <ArrowUpRight className="h-4 w-4 text-slate-300" />
                    </a>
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

                  <Button
                    asChild
                    variant="outline"
                    className="mt-6 h-9 rounded-full border-white/10 bg-white/[0.03] text-slate-200 hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:text-white"
                  >
                    <a
                      href={product.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit {product.name}
                      <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                    </a>
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
