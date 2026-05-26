"use client";

import { motion } from "framer-motion";
import { Infinity as InfinityIcon, Lightbulb, Cpu, TrendingUp } from "lucide-react";
import { fadeUp } from "@/lib/motion";

const visionPoints = [
  {
    icon: Lightbulb,
    title: "Future Ventures",
    description: "New product ideas in constant exploration",
  },
  {
    icon: Cpu,
    title: "AI-Native Software",
    description: "Built with the latest generative AI tooling",
  },
  {
    icon: TrendingUp,
    title: "Scaling Ideas",
    description: "From prototype to product-market fit",
  },
  {
    icon: InfinityIcon,
    title: "Continuous Innovation",
    description: "The lab never stops experimenting",
  },
];

export function VisionSection() {
  return (
    <section id="vision" className="relative overflow-hidden py-28 sm:py-36">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(59,130,246,0.08),transparent)]" />
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(34,211,238,0.06),transparent_50%)]"
        />
        <motion.div
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(139,92,246,0.06),transparent_50%)]"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.2em] text-violet-400/80">
            Vision
          </span>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl lg:leading-[1.1]">
            Building the Next Wave of{" "}
            <span className="bg-gradient-to-r from-violet-300 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              AI-Enabled Products
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
            Auxora is just getting started. We&apos;re building a portfolio of
            AI-native software ventures — each one an experiment in what&apos;s
            possible when product thinking meets generative AI.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visionPoints.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 text-center backdrop-blur-xl transition-all duration-500 hover:border-violet-500/20 hover:bg-white/[0.04]"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 transition-transform duration-300 group-hover:scale-110">
                <point.icon className="h-5 w-5 text-violet-400" />
              </div>
              <h3 className="font-semibold text-white">{point.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{point.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center text-sm font-medium uppercase tracking-[0.2em] text-slate-500"
        >
          The potential is expanding
        </motion.p>
      </div>
    </section>
  );
}
