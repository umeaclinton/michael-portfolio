"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "ABOUT", href: "/#about" },
  { label: "WORK", href: "/#work" },
  { label: "SKILLS", href: "/#stack" },
  { label: "PROJECTS", href: "/#projects" },
  { label: "CREATIVE", href: "/creative" },
  { label: "CONTACT", href: "/#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-xl bg-black/80 border-b border-ink-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-ink-950 font-display font-semibold tracking-tight text-base"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-flare" />
          <span>{PROFILE.navWordmark}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const isActive = item.href === "/creative" && pathname === "/creative";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-mono text-[11px] tracking-[0.18em] transition-colors ${
                  isActive
                    ? "text-flare font-semibold"
                    : "text-ink-800 hover:text-ink-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink-950 text-black font-mono text-[11px] font-medium tracking-[0.12em] uppercase hover:bg-flare hover:text-white transition-colors"
          >
            HIRE ME <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-lg border border-ink-200 text-ink-950"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink-200 bg-black/95 px-5 py-4 space-y-3">
          {NAV_LINKS.map((item) => {
            const isActive = item.href === "/creative" && pathname === "/creative";
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block font-mono text-xs tracking-[0.18em] py-1.5 ${
                  isActive ? "text-flare font-semibold" : "text-ink-800 hover:text-flare"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-flare text-white font-mono text-xs tracking-[0.12em] uppercase"
          >
            HIRE ME <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </header>
  );
}
