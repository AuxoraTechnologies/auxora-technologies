"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GradientOrbsProps {
  className?: string;
}

export function GradientOrbs({ className }: GradientOrbsProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
      aria-hidden
    >
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-[20%] top-[10%] h-[500px] w-[500px] rounded-full bg-cyan-500/15 blur-[120px]"
      />
      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-[10%] top-[30%] h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[140px]"
      />
      <motion.div
        animate={{
          x: [0, 20, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] left-[30%] h-[400px] w-[400px] rounded-full bg-violet-600/10 blur-[100px]"
      />
    </div>
  );
}
