"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { PROCESS_STEPS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/motion";

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section id="process" className="relative py-28 sm:py-36">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Process"
          title="From Idea to Product, at AI Speed"
          description="Our AI-assisted development approach compresses the traditional product lifecycle — from opportunity to scale."
        />

        <div ref={containerRef} className="relative mt-20">
          <div className="absolute left-[19px] top-0 hidden h-full w-px bg-white/[0.06] md:left-1/2 md:block md:-translate-x-px">
            <motion.div
              className="w-full bg-gradient-to-b from-cyan-500 via-blue-500 to-violet-500"
              style={{ height: lineHeight }}
            />
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-12 md:space-y-0"
          >
            {PROCESS_STEPS.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={step.step}
                  variants={staggerItem}
                  className="relative md:grid md:grid-cols-2 md:gap-12 md:py-8"
                >
                  <div
                    className={`md:pr-12 ${isEven ? "md:text-right" : "md:col-start-2 md:pl-12"}`}
                  >
                    <div
                      className={`flex items-center gap-4 ${isEven ? "md:flex-row-reverse" : ""}`}
                    >
                      <span className="text-4xl font-bold text-cyan-500/20">
                        {step.step}
                      </span>
                      <div
                        className={`${isEven ? "md:text-right" : ""}`}
                      >
                        <h3 className="text-xl font-semibold text-white">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute left-0 top-6 hidden md:left-1/2 md:block md:-translate-x-1/2">
                    <motion.div
                      whileInView={{ scale: [0, 1.2, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="relative flex h-10 w-10 items-center justify-center"
                    >
                      <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-md" />
                      <div className="relative h-3 w-3 rounded-full border-2 border-cyan-400 bg-[#030712]" />
                    </motion.div>
                  </div>

                  <div className={`hidden md:block ${isEven ? "md:col-start-2" : ""}`} />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
