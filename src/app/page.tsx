"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ArrowUp } from "lucide-react";
import {
  ABOUT,
  APPROACH_STEPS,
  EXPERIENCE,
  PRINCIPLES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectPreview } from "@/components/ProjectPreview";
import { BeyondWorkSection } from "@/components/BeyondWorkSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  const marqueeLoop = [...PROFILE.marqueeItems, ...PROFILE.marqueeItems];

  return (
    <div id="top" className="min-h-screen bg-black text-ink-900">
      <Preloader />
      <Navbar />

      <main className="pt-24 md:pt-28">
        {/* HERO SECTION */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-16 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden bg-flare border border-ink-200 shadow-2xl">
                <Image
                  src="/images/hero-portrait.webp"
                  alt={PROFILE.fullName}
                  fill
                  priority
                  className="object-cover object-top"
                />
                <div className="absolute left-3 right-3 sm:right-auto bottom-3 bg-black/90 backdrop-blur-md border border-ink-200 rounded-xl px-3.5 py-2.5 shadow-lg">
                  <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-flare">
                    {PROFILE.currentlyLabel}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-ink-950 mt-0.5">
                    {PROFILE.currentlyValue}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-ink-200 bg-ink-50 font-mono text-[11px] tracking-[0.14em] uppercase text-ink-900">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                {PROFILE.availability}
              </div>

              <div className="font-mono text-xs tracking-[0.2em] uppercase text-flare">
                {PROFILE.eyebrow}
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-display leading-[1.02] text-ink-950">
                I engineer production systems that{" "}
                <span className="font-serif italic font-normal text-flare">
                  ship &amp; scale.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-ink-800 leading-relaxed max-w-2xl">
                {PROFILE.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-flare hover:bg-flare-hover text-white font-mono text-xs font-medium tracking-[0.14em] uppercase transition-colors"
                >
                  START A PROJECT <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-ink-200 bg-ink-50 hover:border-ink-400 text-ink-950 font-mono text-xs font-medium tracking-[0.14em] uppercase transition-colors"
                >
                  VIEW WORK
                </a>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-1 px-3 py-2 font-mono text-xs tracking-[0.14em] uppercase text-ink-900 underline decoration-ink-400 underline-offset-4 hover:text-flare hover:decoration-flare transition-colors"
                >
                  RÉSUMÉ <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/creative"
                  className="inline-flex items-center gap-1 px-3 py-2 font-mono text-xs tracking-[0.14em] uppercase text-ink-900 underline decoration-ink-400 underline-offset-4 hover:text-flare hover:decoration-flare transition-colors"
                >
                  DESIGN &amp; VIDEO <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="mt-14 md:mt-16 grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-ink-200 bg-ink-50 divide-y lg:divide-y-0 lg:divide-x divide-ink-200">
            {PROFILE.stats.map((stat) => (
              <div key={stat.label} className="p-6 sm:p-7">
                <div className="font-display text-3xl sm:text-4xl font-bold text-ink-950 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-ink-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* INFINITE MARQUEE */}
        <div className="border-y border-ink-200 bg-ink-50 py-4 overflow-hidden select-none">
          <div className="flex w-max animate-marquee">
            {marqueeLoop.map((item, idx) => (
              <div key={`${item}-${idx}`} className="flex items-center">
                <span className="font-mono text-xs sm:text-sm tracking-[0.16em] uppercase text-ink-900 px-6 whitespace-nowrap">
                  {item}
                </span>
                <span className="text-flare text-sm">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* 01 · ABOUT */}
        <section id="about" className="py-20 md:py-28">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <SectionHeader index="01" label="ABOUT">
              Systems that start with a problem and end in{" "}
              <span className="font-serif italic font-normal text-flare">
                production.
              </span>
            </SectionHeader>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
              <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-ink-800 leading-relaxed">
                {ABOUT.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="lg:col-span-5">
                <div className="grid grid-cols-2 rounded-2xl border border-ink-200 bg-ink-50 divide-x divide-y divide-ink-200 overflow-hidden">
                  {ABOUT.metaGrid.map((cell) => (
                    <div key={cell.label} className="p-5">
                      <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-ink-600">
                        {cell.label}
                      </div>
                      <div className="text-sm font-medium text-ink-950 mt-1.5">
                        {cell.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-600 mb-4">
                WHAT I DO
              </div>
              {ABOUT.capabilities.map((cap) => (
                <motion.div
                  key={cap.index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-2xl border border-ink-200 bg-ink-50 hover:border-flare/40 transition-colors p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8"
                >
                  <span className="font-mono text-sm text-flare shrink-0">
                    {cap.index}
                  </span>
                  <div className="sm:w-72 shrink-0">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-ink-950">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-ink-800 leading-relaxed">
                    {cap.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 · EXPERIENCE */}
        <section id="work" className="py-20 md:py-28 border-t border-ink-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <SectionHeader index="02" label="EXPERIENCE">
              Four years, five seats{" "}
              <span className="font-serif italic font-normal text-flare">
                still shipping.
              </span>
            </SectionHeader>

            <div className="space-y-4">
              {EXPERIENCE.map((exp) => (
                <motion.div
                  key={exp.index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-2xl border border-ink-200 bg-ink-50 hover:border-ink-400/60 transition-colors p-6 sm:p-7"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex items-start gap-4 sm:gap-6">
                      <span className="font-mono text-sm text-flare pt-1 shrink-0">
                        {exp.index}
                      </span>
                      <div className="space-y-2">
                        <div>
                          <h3 className="font-display text-xl font-semibold text-ink-950">
                            {exp.role}
                          </h3>
                          <div className="text-sm text-ink-800 mt-0.5">
                            <span className="text-ink-950 font-medium">{exp.company}</span>{" "}
                            · {exp.location}
                          </div>
                        </div>
                        <p className="text-sm sm:text-base text-ink-800 leading-relaxed max-w-2xl">
                          {exp.summary}
                        </p>
                      </div>
                    </div>

                    <div className="md:text-right shrink-0 pl-9 md:pl-0">
                      <div className="font-mono text-xs tracking-[0.14em] uppercase text-ink-950">
                        {exp.period}
                      </div>
                      <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-flare mt-1">
                        {exp.type}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 · HOW I WORK */}
        <section id="approach" className="py-20 md:py-28 border-t border-ink-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <SectionHeader index="03" label="HOW I WORK">
              Not just code{" "}
              <span className="font-serif italic font-normal text-flare">
                reliability you can measure.
              </span>
            </SectionHeader>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-5">
                <div className="relative h-72 sm:h-96 lg:h-full min-h-[320px] rounded-2xl overflow-hidden border border-ink-200 bg-ink-50">
                  <Image
                    src="/images/workspace-candid.webp"
                    alt="Michael working at his desk"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute left-4 bottom-4 font-mono text-xs tracking-[0.14em] text-ink-950">
                    In the build · Abuja, NG
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                {APPROACH_STEPS.map((step) => (
                  <div
                    key={step.index}
                    className="rounded-2xl border border-ink-200 bg-ink-50 p-6 sm:p-7 space-y-2"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-flare">{step.index}</span>
                      <h3 className="font-display text-xl font-semibold text-ink-950">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-ink-800 leading-relaxed pl-7">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 · SKILLS */}
        <section id="stack" className="py-20 md:py-28 border-t border-ink-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <SectionHeader index="04" label="SKILLS">
              Tools for full-stack, quant &amp; automation{" "}
              <span className="font-serif italic font-normal text-flare">
                end to end.
              </span>
            </SectionHeader>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SKILL_CATEGORIES.map((cat) => (
                <div
                  key={cat.index}
                  className="rounded-2xl border border-ink-200 bg-ink-50 p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold text-ink-950">
                      {cat.title}
                    </h3>
                    <span className="font-mono text-xs text-flare">{cat.index}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-full border border-ink-200 bg-black font-mono text-[11px] text-ink-900"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 · SELECTED WORK */}
        <section id="projects" className="py-20 md:py-28 border-t border-ink-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <SectionHeader index="05" label="SELECTED WORK">
              Systems I&apos;ve shipped{" "}
              <span className="font-serif italic font-normal text-flare">
                in production.
              </span>
            </SectionHeader>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4 }}
                  className="group rounded-2xl border border-ink-200 bg-ink-50 hover:border-flare/60 transition-all overflow-hidden flex flex-col"
                >
                  <a href={project.url} target="_blank" rel="noreferrer" className="block">
                    <ProjectPreview project={project} />
                  </a>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-2"
                      >
                        <h3 className="font-display text-xl font-semibold text-ink-950 group-hover:text-flare transition-colors">
                          {project.title}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 text-ink-600 group-hover:text-flare group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                      </a>
                      <p className="text-sm text-ink-800 leading-relaxed">
                        {project.description}
                      </p>

                      {project.extraLinks && project.extraLinks.length > 0 && (
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          {project.extraLinks.map((link) => (
                            <a
                              key={link.label}
                              href={link.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[11px] text-flare hover:underline"
                            >
                              {link.label} <ArrowUpRight className="w-3 h-3" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="space-y-4 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-full border border-ink-200 bg-black font-mono text-[10px] tracking-[0.08em] text-ink-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="pt-1 flex items-center justify-between gap-3">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-flare hover:bg-flare-hover text-white font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors"
                        >
                          {project.ctaLabel || "VIEW LIVE"} <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                        <span className="font-mono text-[11px] text-ink-600 truncate">
                          {project.displayUrl}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-ink-200 bg-ink-50 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-sm text-ink-800">
                More repositories, quant research, and security tooling live on GitHub.
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] uppercase text-flare hover:underline"
              >
                See more on GitHub <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* DESIGN, BRAND IDENTITY & VIDEO PRODUCTION ENTRY */}
            <div className="mt-8 rounded-2xl border border-flare/40 bg-ink-50 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-flare">
                  CREATIVE &amp; MEDIA PORTFOLIO
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-950">
                  Design, Brand Identity &amp; Video Production
                </h3>
                <p className="text-sm sm:text-base text-ink-800 leading-relaxed">
                  Explore my non-engineering creative showcase: playable AI video productions for BCC, commercial product reels, 5 full brand identity case studies, 7 monochrome logomarks, and campaign graphics.
                </p>
              </div>
              <Link
                href="/creative"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-flare hover:bg-flare-hover text-white font-mono text-xs font-medium tracking-[0.14em] uppercase transition-colors shrink-0"
              >
                OPEN /CREATIVE SHOWCASE <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 06 · PRINCIPLES */}
        <section id="principles" className="py-20 md:py-28 border-t border-ink-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <SectionHeader index="06" label="PRINCIPLES">
              Ideas I keep coming back to{" "}
              <span className="font-serif italic font-normal text-flare">so far.</span>
            </SectionHeader>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.index}
                  className="rounded-2xl border border-ink-200 bg-ink-50 p-6 sm:p-7 space-y-3"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em]">
                    <span className="text-flare">{item.index}</span>
                    <span className="text-ink-600 uppercase">PRINCIPLE</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink-950">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-800 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07 · BEYOND THE WORK */}
        <BeyondWorkSection />

        {/* 08 · CONTACT */}
        <ContactSection />
      </main>

      {/* PRE-FOOTER CTA & FOOTER */}
      <footer className="pb-12 pt-4">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="rounded-3xl border border-ink-200 bg-ink-50 p-8 sm:p-12 text-center space-y-5">
            <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-flare">
              LET&apos;S BUILD SOMETHING
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-display text-ink-950 max-w-xl mx-auto">
              Have a product or system in mind? I can help you ship it.
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-flare hover:bg-flare-hover text-white font-mono text-xs font-medium tracking-[0.14em] uppercase transition-colors"
              >
                START A PROJECT <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-ink-200 bg-black hover:border-ink-400 text-ink-950 font-mono text-xs font-medium tracking-[0.14em] uppercase transition-colors"
              >
                CHAT ON WHATSAPP
              </a>
            </div>
          </div>

          <div className="border-t border-ink-200 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="font-display text-lg font-bold text-ink-950">
                {PROFILE.footerWordmark}
                <span className="text-flare">.</span>
              </div>
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-ink-600 mt-1">
                FULL-STACK · QUANT SYSTEMS · AUTOMATION
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] tracking-[0.14em] uppercase text-ink-800">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-flare">
                GITHUB ↗
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-flare">
                LINKEDIN ↗
              </a>
              <a href={PROFILE.scholar} target="_blank" rel="noreferrer" className="hover:text-flare">
                SCHOLAR ↗
              </a>
              <a href={PROFILE.whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-flare">
                WHATSAPP ↗
              </a>
              <a
                href="#top"
                className="inline-flex items-center gap-1 text-ink-950 hover:text-flare"
              >
                <ArrowUp className="w-3.5 h-3.5" /> BACK TO TOP
              </a>
            </div>
          </div>

          <div className="font-mono text-[11px] text-ink-600 flex flex-wrap justify-between gap-2">
            <span>© 2026 {PROFILE.fullName}. All rights reserved.</span>
            <span>Built with Next.js · Abuja, NG</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
