"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GradientOrbs } from "@/components/effects/gradient-orbs";
import { fadeUp } from "@/lib/motion";

export function CtaSection() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-36">
      <GradientOrbs className="opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(34,211,238,0.1),transparent)]" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="relative mx-auto max-w-4xl px-6 text-center lg:px-8"
      >
        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] px-8 py-16 backdrop-blur-xl sm:px-16 sm:py-20">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5" />

          <div className="relative">
            <span className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.2em] text-cyan-400/80">
              Get Started
            </span>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
              The Future of Product Building is{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                AI-Native
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-slate-400 sm:text-lg">
              Explore what Auxora is building — or reach out to connect about
              AI-native product development and venture collaboration.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="group h-12 w-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 text-base font-medium text-white shadow-lg shadow-cyan-500/25 hover:from-cyan-400 hover:to-blue-500 sm:w-auto"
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
                className="h-12 w-full rounded-full border-white/10 bg-white/[0.03] px-8 text-base text-slate-200 backdrop-blur-sm hover:border-white/20 hover:bg-white/[0.06] sm:w-auto"
              >
                <a href="mailto:inquiry@auxoratechnologies.com">
                  <Mail className="mr-2 h-4 w-4" />
                  Get in Touch
                </a>
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
