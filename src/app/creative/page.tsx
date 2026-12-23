import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Film, Layers, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CreativeShowcase } from "@/components/CreativeShowcase";
import { CREATIVE_INTRO } from "@/data/creative";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Design, Brand Identity & Video Production | Michael Udochukwu Odoemenam",
  description:
    "End-to-end AI video production for BCC, commercial product reels for Kazak and Admos Place, 5 full brand identity case studies, 7 monochrome logomarks, and social media campaign graphics.",
  openGraph: {
    title: "Design, Brand Identity & Video Production | Michael Udochukwu Odoemenam",
    description:
      "End-to-end AI video production, short-form editing, brand identity systems, and social media marketing graphics.",
    type: "website",
  },
};

export default function CreativePage() {
  return (
    <div className="min-h-screen bg-black text-ink-900">
      <Navbar />

      <main className="pt-28 pb-20">
        {/* Creative Hero */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-12 border-b border-ink-200">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-ink-700 hover:text-flare transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Engineering Portfolio
              </Link>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-ink-200 bg-ink-50 font-mono text-[11px] tracking-[0.14em] uppercase text-ink-900">
                <span className="w-2 h-2 rounded-full bg-flare" />
                CREATIVE &amp; MEDIA SHOWCASE
              </div>
            </div>

            <div className="font-mono text-xs tracking-[0.2em] uppercase text-flare">
              {CREATIVE_INTRO.eyebrow}
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-display leading-[1.04] text-ink-950 max-w-4xl">
              {CREATIVE_INTRO.headline}{" "}
              <span className="font-serif italic font-normal text-flare">
                {CREATIVE_INTRO.headlineAccent}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-ink-800 leading-relaxed max-w-3xl">
              {CREATIVE_INTRO.description}
            </p>

            {/* Focus Areas & Tool Stack Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="rounded-2xl border border-ink-200 bg-ink-50 p-5 space-y-2">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-flare">
                  <Film className="w-3.5 h-3.5" /> 01 · AI Video Production
                </div>
                <p className="text-xs sm:text-sm text-ink-800 leading-relaxed">
                  9 BCC episodes (1 long-form YouTube + 8 TikTok/Reels shorts) and commercial product reels for Kazak &amp; Admos Place.
                </p>
              </div>
              <div className="rounded-2xl border border-ink-200 bg-ink-50 p-5 space-y-2">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-flare">
                  <Layers className="w-3.5 h-3.5" /> 02 · Brand Identity
                </div>
                <p className="text-xs sm:text-sm text-ink-800 leading-relaxed">
                  5 full brand guidelines (Nexora, Dev-Oma Media Concepts, UMEAFCN Hub, Masta Blendz, Trybecoin) plus 7 monochrome logomarks.
                </p>
              </div>
              <div className="rounded-2xl border border-ink-200 bg-ink-50 p-5 space-y-2">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-flare">
                  <Sparkles className="w-3.5 h-3.5" /> 03 · Marketing Graphics
                </div>
                <p className="text-xs sm:text-sm text-ink-800 leading-relaxed">
                  14 standalone campaign flyers &amp; infographics for healthcare clinics, podcasts, hospitality, fintech, beauty, and live events.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 3-Tab Showcase */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12">
          <CreativeShowcase />
        </section>
      </main>

      {/* Footer CTA */}
      <footer className="pb-12 pt-4 border-t border-ink-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-lg font-bold text-ink-950">
              {PROFILE.footerWordmark}
              <span className="text-flare">.</span>
            </div>
            <div className="font-mono text-[11px] text-ink-700 mt-1">
              {PROFILE.email} · {PROFILE.phone}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-flare hover:bg-flare-hover text-white font-mono text-xs font-medium tracking-[0.12em] uppercase transition-colors"
            >
              BOOK CREATIVE / VIDEO PROJECT <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink-200 bg-ink-50 hover:border-ink-400 text-ink-950 font-mono text-xs font-medium tracking-[0.12em] uppercase transition-colors"
            >
              ENGINEERING HOME
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
