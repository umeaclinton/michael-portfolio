"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const LOG_LINES = [
  "> Initializing portfolio...",
  "> Loading 10K+ platform users served...",
  "> Syncing 40 indexed research records...",
  "> Calibrating MQL5, FastAPI & Next.js systems...",
  "> Ready to build with you",
  "> Welcome. Let's build something solid.",
];

const TOTAL_CHARS = LOG_LINES.reduce((sum, l) => sum + l.length, 0);

export function Preloader() {
  const [typedChars, setTypedChars] = useState(0);
  const [splitting, setSplitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      setTypedChars(current);
      if (current >= TOTAL_CHARS) {
        clearInterval(interval);
        setTimeout(() => setSplitting(true), 420);
        setTimeout(() => setDone(true), 1120);
      }
    }, 16);

    return () => clearInterval(interval);
  }, []);

  function handleSkip() {
    setSplitting(true);
    setTimeout(() => setDone(true), 650);
  }

  if (done) return null;

  const progress = Math.min(100, Math.round((typedChars / TOTAL_CHARS) * 100));
  const filledBlocks = Math.round((progress / 100) * 14);
  const emptyBlocks = Math.max(0, 14 - filledBlocks);
  const asciiBar = `[${"#".repeat(filledBlocks)}${".".repeat(emptyBlocks)}]`;

  // Slice LOG_LINES according to total typedChars
  let remaining = typedChars;
  const renderedLines: { text: string; isLastActive: boolean; isFinal: boolean }[] = [];

  for (let i = 0; i < LOG_LINES.length; i++) {
    const line = LOG_LINES[i];
    if (remaining <= 0) break;
    const take = Math.min(line.length, remaining);
    remaining -= take;
    const isCurrentTyping = remaining === 0 && typedChars < TOTAL_CHARS;
    renderedLines.push({
      text: line.slice(0, take),
      isLastActive: isCurrentTyping || (i === LOG_LINES.length - 1 && typedChars >= TOTAL_CHARS),
      isFinal: i === LOG_LINES.length - 1,
    });
  }

  const Content = (
    <div className="w-full max-w-xl mx-auto px-5 space-y-5">
      <div className="space-y-1.5">
        <div className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-flare">
          MICHAEL ODOEMENAM · FULL-STACK · QUANT · AUTOMATION
        </div>
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-white tracking-tight">
          Engineering systems that ship and scale
        </h2>
        <p className="font-mono text-[11px] text-ink-600">
          Available for engineering roles and contracts
        </p>
      </div>

      {/* Terminal Log Card with Typewriter Effect */}
      <div className="rounded-xl border border-ink-200 bg-[#070707] p-4 sm:p-5 font-mono text-xs space-y-2 min-h-[168px]">
        {renderedLines.map((item, i) => (
          <div
            key={i}
            className={
              item.isFinal
                ? "text-white font-semibold pt-1"
                : "text-ink-800"
            }
          >
            <span>{item.text}</span>
            {item.isLastActive && (
              <span className="inline-block w-1.5 h-3.5 bg-flare ml-1 align-middle animate-pulse" />
            )}
          </div>
        ))}
      </div>

      {/* ASCII + Orange Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="text-flare">{asciiBar}</span>
          <span className="text-ink-600 truncate">
            Open to engineering roles and contracts...
          </span>
        </div>
        <div className="h-[2px] w-full bg-ink-200 overflow-hidden rounded-full">
          <div
            className="h-full bg-flare transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 2x2 Stats Grid customized to Michael's numbers */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-ink-200 bg-[#070707] p-4">
          <div className="font-display text-2xl font-bold text-white">
            10K<span className="text-flare">+</span>
          </div>
          <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-600 mt-1">
            PLATFORM USERS
          </div>
        </div>

        <div className="rounded-xl border border-ink-200 bg-[#070707] p-4">
          <div className="font-display text-2xl font-bold text-white">
            4<span className="text-flare">+</span>
          </div>
          <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-600 mt-1">
            YEARS BUILDING
          </div>
        </div>

        <div className="rounded-xl border border-ink-200 bg-[#070707] p-4">
          <div className="font-display text-2xl font-bold text-white">
            40<span className="text-flare">+</span>
          </div>
          <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-600 mt-1">
            RESEARCH RECORDS
          </div>
        </div>

        <div className="rounded-xl border border-ink-200 bg-[#070707] p-4">
          <div className="font-display text-2xl font-bold text-flare">∞</div>
          <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-600 mt-1">
            SYSTEMS BUILDER
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 pointer-events-auto select-none">
        {/* Top Half Curtain */}
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: splitting ? "-100%" : 0 }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-x-0 top-0 h-1/2 bg-black overflow-hidden border-b border-ink-200/70"
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, #1a1a1a 1px, transparent 1px), linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <button
            type="button"
            onClick={handleSkip}
            className="absolute top-6 right-6 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-ink-200 bg-black/80 hover:border-flare font-mono text-[10px] tracking-[0.16em] uppercase text-ink-800 hover:text-white transition-colors"
          >
            SKIP <ArrowRight className="w-3 h-3" />
          </button>

          <div className="relative h-[200%] flex items-center justify-center">
            {Content}
          </div>
        </motion.div>

        {/* Bottom Half Curtain */}
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: splitting ? "100%" : 0 }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-x-0 bottom-0 h-1/2 bg-black overflow-hidden border-t border-ink-200/70"
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, #1a1a1a 1px, transparent 1px), linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative -top-full h-[200%] flex items-center justify-center">
            {Content}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
