"use client";

import { motion } from "framer-motion";

const nodes = [
  { x: 50, y: 20 },
  { x: 20, y: 50 },
  { x: 80, y: 50 },
  { x: 35, y: 80 },
  { x: 65, y: 80 },
  { x: 50, y: 55 },
];

const connections = [
  [0, 5],
  [1, 5],
  [2, 5],
  [3, 5],
  [4, 5],
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 4],
  [3, 4],
];

export function NeuralVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-violet-500/20 blur-3xl" />
      <svg
        viewBox="0 0 100 100"
        className="relative h-full w-full"
        aria-hidden
      >
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(34, 211, 238)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="rgb(139, 92, 246)" stopOpacity="0.3" />
          </linearGradient>
          <radialGradient id="nodeGrad">
            <stop offset="0%" stopColor="rgb(34, 211, 238)" />
            <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity="0.5" />
          </radialGradient>
        </defs>

        {connections.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="url(#lineGrad)"
            strokeWidth="0.3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.5 }}
            transition={{ duration: 1.5, delay: i * 0.1 }}
          />
        ))}

        {nodes.map((node, i) => (
          <motion.g key={i}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="2.5"
              fill="url(#nodeGrad)"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            />
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="4"
              fill="none"
              stroke="rgb(34, 211, 238)"
              strokeWidth="0.2"
              opacity="0.4"
              animate={{ r: [4, 6, 4], opacity: [0.4, 0, 0.4] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          </motion.g>
        ))}

        <motion.circle
          cx="50"
          cy="55"
          r="8"
          fill="none"
          stroke="url(#lineGrad)"
          strokeWidth="0.2"
          animate={{ r: [8, 12, 8], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </svg>

      <motion.div
        className="absolute inset-0 rounded-full border border-cyan-500/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-4 rounded-full border border-violet-500/10"
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
