"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Zap,
  Layers,
  Target,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlowCard } from "@/components/ui/glow-card";
import { ABOUT_PILLARS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/motion";

const iconMap: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  zap: Zap,
  layers: Layers,
  target: Target,
};

export function AboutSection() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(59,130,246,0.06),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="About"
          title="An AI Product Lab for the Next Generation"
          description="Auxora Technologies builds and launches software products using AI-assisted development — tools like Cursor, rapid experimentation, and modern engineering. The ventures are user-focused apps; AI powers how we build them."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ABOUT_PILLARS.map((pillar) => {
            const Icon = iconMap[pillar.icon];
            return (
              <motion.div key={pillar.title} variants={staggerItem}>
                <GlowCard className="h-full">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10">
                    <Icon className="h-5 w-5 text-cyan-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </GlowCard>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-16 max-w-3xl text-center text-base leading-relaxed text-slate-400"
        >
          From AI-assisted tooling and modern product design to rapid
          experimentation and scaling what works — Auxora combines strategic
          thinking with accelerated execution to build software that matters.
        </motion.p>
      </div>
    </section>
  );
}
