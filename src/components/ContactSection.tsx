"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, subject, message }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-20 md:py-28 border-t border-ink-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader index="07" label="CONTACT">
          Have something worth building?{" "}
          <span className="font-serif italic font-normal text-flare">Let&apos;s talk.</span>
        </SectionHeader>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-3">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-600">
                DIRECT
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-lg sm:text-xl font-medium text-ink-950 underline decoration-ink-400 underline-offset-4 hover:decoration-flare transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-ink-200 bg-ink-50 hover:border-flare/60 font-mono text-[11px] tracking-[0.12em] uppercase text-ink-900 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> Copy
                    </>
                  )}
                </button>
              </div>
              <p className="text-sm text-ink-600">
                Based in {PROFILE.location}. Open to remote global roles and contracts.
              </p>
            </div>

            <div className="space-y-3">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-600">
                ELSEWHERE
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  { label: "GitHub", href: PROFILE.github },
                  { label: "LinkedIn", href: PROFILE.linkedin },
                  { label: "Google Scholar", href: PROFILE.scholar },
                  { label: "HackenProof", href: PROFILE.hackenproof },
                  { label: "Zenodo Archive", href: PROFILE.zenodo },
                  { label: "WhatsApp", href: PROFILE.whatsappUrl },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-ink-900 underline decoration-ink-400/70 underline-offset-4 hover:text-flare hover:decoration-flare transition-colors"
                  >
                    {link.label} <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">
            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] tracking-[0.2em] uppercase text-ink-600 mb-2"
              >
                YOUR EMAIL
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full bg-transparent border-b border-ink-200 focus:border-flare outline-none py-3 text-ink-950 placeholder:text-ink-600 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-[11px] tracking-[0.2em] uppercase text-ink-600 mb-2"
              >
                SUBJECT
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Full-stack build, quant system, or engineering role"
                className="w-full bg-transparent border-b border-ink-200 focus:border-flare outline-none py-3 text-ink-950 placeholder:text-ink-600 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] tracking-[0.2em] uppercase text-ink-600 mb-2"
              >
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me what you're building, timeline, and scope..."
                className="w-full bg-transparent border-b border-ink-200 focus:border-flare outline-none py-3 text-ink-950 placeholder:text-ink-600 resize-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-flare hover:bg-flare-hover text-white font-mono text-xs font-medium tracking-[0.14em] uppercase transition-colors disabled:opacity-60"
              >
                {status === "sending" ? "SENDING..." : "SEND MESSAGE"}
                <ArrowRight className="w-4 h-4" />
              </button>

              {status === "sent" && (
                <span className="font-mono text-xs text-emerald-400">
                  Message received. I&apos;ll reply shortly.
                </span>
              )}
              {status === "error" && (
                <span className="font-mono text-xs text-red-400">
                  Could not send right now. Email me directly or use WhatsApp.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
