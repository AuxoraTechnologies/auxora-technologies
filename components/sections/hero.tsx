"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GradientOrbs } from "@/components/effects/gradient-orbs";
import { Particles } from "@/components/effects/particles";
import { NeuralVisual } from "@/components/effects/neural-visual";
import { staggerContainer, staggerItem } from "@/lib/motion";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <GradientOrbs />
      <Particles />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.12),transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#030712] to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-6 pt-28 pb-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:pt-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col"
        >
          <motion.div variants={staggerItem}>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.15em] text-cyan-400/90">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
              </span>
              AI Product Lab
            </span>
          </motion.div>

          <motion.h1
            variants={staggerItem}
            className="mt-8 text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            Building Software Ventures for the{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Future
            </span>
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-slate-400"
          >
            Auxora Technologies is an AI Product Lab that builds and launches
            real software ventures — using AI-assisted development tools like
            Cursor, rapid experimentation, and modern engineering. Our products
            serve users; our edge is how we build.
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="group h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 text-base font-medium text-white shadow-lg shadow-cyan-500/25 hover:from-cyan-400 hover:to-blue-500 hover:shadow-cyan-500/40"
            >
              <a href="#products">
                Explore Products
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-full border-white/10 bg-white/[0.03] px-8 text-base text-slate-200 backdrop-blur-sm hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
            >
              <a href="#about">Our Approach</a>
            </Button>
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="mt-16 flex flex-wrap gap-8 border-t border-white/[0.06] pt-8"
          >
            {[
              { value: "AI-Assisted", label: "Development" },
              { value: "Rapid", label: "Experimentation" },
              { value: "Real-World", label: "Deployment" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-lg font-semibold text-white">{stat.value}</p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none"
        >
          <div className="absolute -inset-8 rounded-3xl bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/10 blur-2xl" />
          <div className="relative rounded-3xl border border-white/[0.06] bg-white/[0.02] p-8 backdrop-blur-xl">
            <NeuralVisual />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-slate-500 transition-colors hover:text-cyan-400"
        aria-label="Scroll to about"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="h-6 w-6" />
        </motion.div>
      </motion.a>
    </section>
  );
}
