"use client";

import { motion } from "framer-motion";
import {
  Code2,
  FlaskConical,
  Brain,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { CAPABILITIES } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/motion";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  code: Code2,
  flask: FlaskConical,
  brain: Brain,
  rocket: Rocket,
};

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="relative py-28 sm:py-36">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Capabilities"
          title="AI-Assisted Development. Guided by Strategy. Delivered Through Execution."
          description="We use AI tools like Cursor to accelerate how we build — from prototype to production — while keeping product thinking and user needs at the center."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid gap-6 md:grid-cols-2"
        >
          {CAPABILITIES.map((cap) => {
            const Icon = iconMap[cap.icon];
            return (
              <motion.div
                key={cap.title}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative"
              >
                <div
                  className={cn(
                    "absolute -inset-px rounded-2xl bg-gradient-to-br opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100",
                    cap.gradient
                  )}
                />
                <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0a0f1a]/80 p-8 backdrop-blur-xl transition-all duration-500 group-hover:border-cyan-500/20 group-hover:shadow-[0_0_60px_-15px_rgba(34,211,238,0.2)]">
                  <div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-br opacity-50",
                      cap.gradient
                    )}
                  />
                  <div className="relative">
                    <motion.div
                      whileHover={{ rotate: [0, -5, 5, 0] }}
                      transition={{ duration: 0.5 }}
                      className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]"
                    >
                      <Icon className="h-7 w-7 text-cyan-400" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-white">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {cap.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
