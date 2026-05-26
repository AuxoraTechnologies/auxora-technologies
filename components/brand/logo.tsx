"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  href?: string;
  showWordmark?: boolean;
  iconSize?: number;
}

export function Logo({
  className,
  href = "#",
  showWordmark = true,
  iconSize = 40,
}: LogoProps) {
  const [imageError, setImageError] = useState(false);

  const icon = !imageError ? (
    <img
      src="/logo.png?v=2"
      alt="Auxora"
      width={iconSize}
      height={iconSize}
      className="shrink-0 rounded-full object-contain select-none"
      onError={() => setImageError(true)}
      draggable={false}
    />
  ) : (
    <div
      className="flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400"
      style={{ width: iconSize, height: iconSize }}
    >
      <span
        className="font-bold text-white"
        style={{ fontSize: iconSize * 0.42 }}
        aria-hidden
      >
        A
      </span>
    </div>
  );

  const content = (
    <div className={cn("group flex items-center gap-3", className)}>
      <div className="relative shrink-0 transition-transform duration-300 group-hover:scale-[1.02]">
        {icon}
        <div className="pointer-events-none absolute inset-0 rounded-full bg-cyan-400/0 blur-md transition-all duration-300 group-hover:bg-cyan-400/10" />
      </div>
      {showWordmark && (
        <span className="bg-gradient-to-r from-violet-300 via-blue-300 to-cyan-300 bg-clip-text text-[0.95rem] font-semibold tracking-[0.22em] text-transparent sm:text-base">
          AUXORA
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="inline-flex rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030712]"
      >
        {content}
      </Link>
    );
  }

  return content;
}
