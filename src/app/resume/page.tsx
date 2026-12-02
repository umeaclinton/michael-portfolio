"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  RESUME_COMPETENCIES,
} from "@/data/portfolio";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-black text-ink-900 py-10 px-5 sm:px-8 print:bg-white print:p-0">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Top Action Bar */}
        <div className="no-print flex items-center justify-between gap-4 border-b border-ink-200 pb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-ink-800 hover:text-flare"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-flare hover:bg-flare-hover text-white font-mono text-xs tracking-[0.12em] uppercase transition-colors"
          >
            <Printer className="w-3.5 h-3.5" /> Print / Save PDF
          </button>
        </div>

        {/* Resume Document arranged to match Michael's CV structure */}
        <article className="rounded-2xl border border-ink-200 bg-ink-50 p-8 sm:p-12 space-y-7 print:border-none print:bg-white print:p-0 print:text-black">
          {/* 1. Centered Header */}
          <header className="text-center space-y-1.5 border-b border-ink-200 pb-5 print:border-neutral-300">
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink-950 print:text-black uppercase">
              {PROFILE.fullName}
            </h1>
            <p className="text-sm font-medium text-ink-900 print:text-neutral-800">
              Full-Stack Software Engineer | Quantitative Systems | AI and Media Automation
            </p>
            <div className="text-xs text-ink-800 print:text-neutral-700 pt-1">
              {PROFILE.location} &nbsp;|&nbsp; Phone: {PROFILE.phone} &nbsp;|&nbsp; Email:{" "}
              <a href={`mailto:${PROFILE.email}`} className="underline hover:text-flare">
                {PROFILE.email}
              </a>
            </div>
            <div className="text-xs text-ink-800 print:text-neutral-700 flex flex-wrap justify-center gap-x-2 gap-y-1">
              <span>
                Portfolio:{" "}
                <Link href="/" className="underline hover:text-flare">
                  umeaclinton.vercel.app
                </Link>
              </span>
              <span>|</span>
              <span>
                LinkedIn:{" "}
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="underline hover:text-flare">
                  linkedin.com/in/umeaclinton
                </a>
              </span>
              <span>|</span>
              <span>
                GitHub:{" "}
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="underline hover:text-flare">
                  github.com/umeaclinton
                </a>
              </span>
            </div>
          </header>

          {/* 2. Professional Summary */}
          <section className="space-y-2">
            <h2 className="text-sm font-bold text-ink-950 print:text-black border-b border-ink-200 pb-1 print:border-neutral-300">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-ink-800 print:text-neutral-800 leading-relaxed">
              Abuja-based software engineer and graduate from the University of Ibadan, Oyo State, Nigeria. Experienced in full-stack web engineering (Next.js, TypeScript, Node.js, PostgreSQL), quantitative algorithmic trading (MQL5, Python MT5), and automated AI/media pipelines. Proven track record leading engineering delivery as CTO at Admos Place, managing a 10,000+ user platform at UMEAFCN Hub, and publishing open-access pathogen surveillance research indexed on Google Scholar and Zenodo.
            </p>
          </section>

          {/* 3. Core Technical Competencies */}
          <section className="space-y-2">
            <h2 className="text-sm font-bold text-ink-950 print:text-black border-b border-ink-200 pb-1 print:border-neutral-300">
              Core Technical Competencies
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-ink-800 print:text-neutral-800">
              {RESUME_COMPETENCIES.map((item) => (
                <li key={item.title} className="leading-relaxed">
                  <span className="font-semibold text-ink-950 print:text-black">
                    {item.title}:{" "}
                  </span>
                  {item.detail}
                </li>
              ))}
            </ul>
          </section>

          {/* 4. Professional Experience */}
          <section className="space-y-3">
            <h2 className="text-sm font-bold text-ink-950 print:text-black border-b border-ink-200 pb-1 print:border-neutral-300">
              Professional Experience
            </h2>
            <div className="space-y-4">
              {EXPERIENCE.map((exp) => (
                <div key={exp.index} className="space-y-1">
                  <div className="text-xs sm:text-sm font-semibold text-ink-950 print:text-black">
                    {exp.role} | {exp.company} ({exp.location})
                  </div>
                  <div className="text-xs italic text-ink-600 print:text-neutral-600">
                    {exp.period}
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-ink-800 print:text-neutral-800">
                    {exp.bullets.map((b, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Education (kept at the bottom half as constant) */}
          <section className="space-y-2">
            <h2 className="text-sm font-bold text-ink-950 print:text-black border-b border-ink-200 pb-1 print:border-neutral-300">
              Education
            </h2>
            <div className="space-y-1 text-xs sm:text-sm">
              <div className="font-semibold text-ink-950 print:text-black">
                Bachelor of Science from the prestigious University of Ibadan, Oyo State | Graduated: February 2025
              </div>
              <ul className="list-disc pl-5 text-ink-800 print:text-neutral-800">
                <li>
                  <span className="font-semibold text-ink-950 print:text-black">
                    Academic Foundation:{" "}
                  </span>
                  Scientific Research Documentation, Quantitative Data Analysis, Standard Operating Procedures (SOPs), and Analytical Methodology.
                </li>
              </ul>
            </div>
          </section>

          {/* 6. Professional Certifications */}
          <section className="space-y-2">
            <h2 className="text-sm font-bold text-ink-950 print:text-black border-b border-ink-200 pb-1 print:border-neutral-300">
              Professional Certifications
            </h2>
            <ul className="list-disc pl-5 text-xs sm:text-sm text-ink-800 print:text-neutral-800">
              <li>
                <span className="font-semibold text-ink-950 print:text-black">
                  Microsoft: GSMDAPBI: Power BI: Get started with Microsoft data analytics
                </span>{" "}
                | Certificate ID: 63864eba41494e679b930e51e7832e38 (Issued: October 19, 2026)
              </li>
            </ul>
          </section>

          {/* 7. Featured Systems and Digital Projects */}
          <section className="space-y-3">
            <h2 className="text-sm font-bold text-ink-950 print:text-black border-b border-ink-200 pb-1 print:border-neutral-300">
              Featured Systems and Digital Projects
            </h2>
            <div className="space-y-3">
              {PROJECTS.map((project) => (
                <div key={project.id} className="space-y-1">
                  <div className="text-xs sm:text-sm font-semibold text-ink-950 print:text-black">
                    {project.title}
                  </div>
                  <div className="text-xs italic text-ink-600 print:text-neutral-600">
                    Role: {project.role} | Live:{" "}
                    {project.extraLinks && project.extraLinks.length > 0 ? (
                      <span className="inline-flex flex-wrap gap-x-2">
                        {project.extraLinks.map((link, idx) => (
                          <span key={link.label}>
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noreferrer"
                              className="underline hover:text-flare"
                            >
                              {link.label}
                            </a>
                            {idx < project.extraLinks!.length - 1 ? " ·" : ""}
                          </span>
                        ))}
                      </span>
                    ) : (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="underline hover:text-flare"
                      >
                        {project.displayUrl}
                      </a>
                    )}
                  </div>
                  <ul className="list-disc pl-5 space-y-0.5 text-xs sm:text-sm text-ink-800 print:text-neutral-800">
                    {project.bullets.map((b, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 8. Verified Profiles and Portfolio (Constant Bottom Section) */}
          <section className="space-y-2">
            <h2 className="text-sm font-bold text-ink-950 print:text-black border-b border-ink-200 pb-1 print:border-neutral-300">
              Verified Profiles and Portfolio
            </h2>
            <div className="space-y-1 text-xs sm:text-sm text-ink-800 print:text-neutral-800">
              <div>
                <span className="font-semibold text-ink-950 print:text-black">
                  Professional Portfolio:{" "}
                </span>
                <a href={PROFILE.portfolioUrl} target="_blank" rel="noreferrer" className="underline hover:text-flare">
                  {PROFILE.portfolioUrl}
                </a>
              </div>
              <div>
                <span className="font-semibold text-ink-950 print:text-black">
                  LinkedIn:{" "}
                </span>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="underline hover:text-flare">
                  {PROFILE.linkedin}
                </a>
              </div>
              <div>
                <span className="font-semibold text-ink-950 print:text-black">
                  GitHub:{" "}
                </span>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="underline hover:text-flare">
                  {PROFILE.github}
                </a>
              </div>
              <div>
                <span className="font-semibold text-ink-950 print:text-black">
                  Google Scholar:{" "}
                </span>
                <a href={PROFILE.scholar} target="_blank" rel="noreferrer" className="underline hover:text-flare">
                  Verified Profile ID: {PROFILE.scholarId}
                </a>
              </div>
              <div>
                <span className="font-semibold text-ink-950 print:text-black">
                  Zenodo Research Archive:{" "}
                </span>
                <a href={PROFILE.zenodo} target="_blank" rel="noreferrer" className="underline hover:text-flare">
                  {PROFILE.zenodoRecord}
                </a>
              </div>
              <div>
                <span className="font-semibold text-ink-950 print:text-black">
                  HackenProof Security Profile:{" "}
                </span>
                <a href={PROFILE.hackenproof} target="_blank" rel="noreferrer" className="underline hover:text-flare">
                  {PROFILE.hackenproof}
                </a>
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
