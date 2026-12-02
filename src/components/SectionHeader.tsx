"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeaderProps {
  index: string;
  label: string;
  children: ReactNode;
}

export function SectionHeader({ index, label, children }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start mb-12 md:mb-16"
    >
      <div className="lg:col-span-4 flex items-center gap-3 pt-1">
        <span className="w-8 h-8 rounded-full border border-flare/50 bg-flare/10 text-flare font-mono text-xs flex items-center justify-center shrink-0">
          {index}
        </span>
        <span className="font-mono text-xs tracking-[0.2em] uppercase text-ink-800">
          {label}
        </span>
      </div>
      <div className="lg:col-span-8">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-display leading-[1.06] text-ink-950">
          {children}
        </h2>
      </div>
    </motion.div>
  );
}
