"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { fadeUp } from "@/lib/motion";

export function FounderSection() {
  return (
    <section id="founder" className="relative py-28 sm:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_50%,rgba(34,211,238,0.04),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            label="Founder"
            title="Founder-Led. AI-Native. Product-Obsessed."
            align="left"
            className="mx-0 max-w-none"
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-white/[0.02] p-8 backdrop-blur-xl sm:p-10">
              <div className="mb-8 flex items-center gap-5">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/20 to-blue-600/10">
                  <span className="text-2xl font-semibold text-cyan-300">A</span>
                  <div className="absolute -inset-1 rounded-2xl bg-cyan-400/10 blur-lg" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">Founder</p>
                  <p className="text-sm text-slate-500">Auxora Technologies</p>
                </div>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                <p>
                  Auxora is founder-led — combining product thinking with
                  AI-native execution to build and launch software ventures that
                  create real-world impact.
                </p>
                <p>
                  Focused on experimentation, design excellence, and rapid
                  deployment — with a deep belief that AI is an accelerator for
                  modern product development, not a replacement for human
                  judgment.
                </p>
                <p>
                  From generative AI workflows and AI strategy to venture
                  building and product execution — every product reflects a
                  commitment to building software the way it should be built in
                  the AI era.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Product Strategy",
                  "AI-Native Engineering",
                  "Venture Building",
                  "Design",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1.5 text-xs text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
