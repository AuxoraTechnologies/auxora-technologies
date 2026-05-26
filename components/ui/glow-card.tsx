"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  gradient?: string;
}

export function GlowCard({
  children,
  className,
  gradient = "from-cyan-500/10 via-blue-500/5 to-violet-500/10",
}: GlowCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 backdrop-blur-xl transition-shadow duration-500",
        "hover:border-cyan-500/20 hover:shadow-[0_0_40px_-12px_rgba(34,211,238,0.25)]",
        className
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100",
          gradient
        )}
      />
      <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-cyan-500/0 via-transparent to-violet-500/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:from-cyan-500/10 group-hover:to-violet-500/10" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
